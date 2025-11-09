import uuid
import json
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlmodel import Session, select

from . import crud, models, database
from .services import vertex, prompt

# --- Router and DB Dependency ---
api_router = APIRouter()

def get_db():
    with Session(database.engine) as session:
        yield session

# --- Pydantic Models ---
class GraphCreate(BaseModel):
    name: str

class GraphRead(BaseModel):
    id: uuid.UUID
    name: str
    updated_at: datetime
    status: str

class ChatPrompt(BaseModel):
    prompt: str

class ChatResponse(BaseModel):
    type: str # 'text' or 'graph'
    content: str | dict
    newTitle: str | None = None

class GenerateResponse(BaseModel):
    newFlowData: dict

# --- Routes ---

@api_router.get("/graphs", tags=["Graphs"], response_model=list[GraphRead])
def read_graphs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    graphs = db.exec(select(models.Graph).order_by(models.Graph.updated_at.desc()).offset(skip).limit(limit)).all()
    return graphs

@api_router.post("/graphs", tags=["Graphs"], response_model=models.Graph)
def create_graph(graph: GraphCreate, db: Session = Depends(get_db)):
    return crud.create_graph(db=db, name=graph.name, user_id=None)

@api_router.get("/graphs/{graph_id}", tags=["Graphs"], response_model=models.Graph)
def read_graph(graph_id: uuid.UUID, db: Session = Depends(get_db)):
    db_graph = crud.get_graph(db, graph_id=graph_id)
    if db_graph is None:
        raise HTTPException(status_code=404, detail="Graph not found")
    return db_graph

@api_router.post("/graphs/{graph_id}/chat", tags=["Chat"], response_model=ChatResponse)
def chat_with_graph(graph_id: uuid.UUID, payload: ChatPrompt, db: Session = Depends(get_db)):
    """
    Handles the drafting conversation (Stage 1).
    Receives user input, returns an AI-generated text proposal.
    """
    db_graph = crud.get_graph(db, graph_id=graph_id)
    if not db_graph:
        raise HTTPException(status_code=404, detail="Graph not found")

    # For now, we'll always treat chat as being in the 'drafting' phase.
    # A more complex implementation could handle refinement of an existing graph.
    
    # Save user message first
    crud.create_chat_message(db, graph_id=graph_id, role="user", content=payload.prompt)

    # --- Stage 1: Analyst ---
    analyst_prompt = prompt.build_analyst_prompt(user_prompt=payload.prompt)
    try:
        structured_data = vertex.generate_json(analyst_prompt)
        crud.update_graph_draft_data(db, graph_id=graph_id, draft_data=structured_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Analyst stage failed: {e}")

    # --- Stage 1.5: Design Proposer ---
    proposer_prompt = prompt.build_design_proposer_prompt(structured_data)
    try:
        text_proposal = vertex.generate_text(proposer_prompt)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Proposer stage failed: {e}")
        
    # Save AI's text proposal
    crud.create_chat_message(db, graph_id=graph_id, role="assistant", content=text_proposal)

    # --- Auto-generate title on first message ---
    new_title = None
    if len(db_graph.chat_history) <= 1 and db_graph.name.startswith("会话"):
        title_prompt = f"请将以下用户指令总结为一个简短的、不超过10个字的标题: '{payload.prompt}'"
        try:
            new_title = vertex.generate_text(title_prompt)
            crud.update_graph_name(db, graph_id=graph_id, name=new_title)
        except Exception as e:
            print(f"Title generation failed: {e}")

    return ChatResponse(type="text", content=text_proposal, newTitle=new_title)


@api_router.post("/graphs/{graph_id}/generate", tags=["Graphs"], response_model=GenerateResponse)
def generate_graph(graph_id: uuid.UUID, db: Session = Depends(get_db)):
    """
    Generates the final graph from the approved draft (Stage 2).
    """
    db_graph = crud.get_graph(db, graph_id=graph_id)
    if not db_graph or not db_graph.draft_data:
        raise HTTPException(status_code=404, detail="Graph or its draft data not found.")

    # --- Stage 2: Layout Artist ---
    layout_prompt = prompt.build_layout_artist_prompt(db_graph.draft_data)
    try:
        new_flow_data = vertex.generate_json(layout_prompt)
        if "flowData" in new_flow_data: # Handle potential nesting
            new_flow_data = new_flow_data["flowData"]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Layout stage failed: {e}")

    # Update graph with final flow data and change status
    db_graph.flow_data = new_flow_data
    db_graph.status = "drawing"
    db.add(db_graph)
    db.commit()
    db.refresh(db_graph)

    # Save a system message indicating graph generation
    crud.create_chat_message(db, graph_id=graph_id, role="system", content="图表已生成。")

    return GenerateResponse(newFlowData=new_flow_data)
