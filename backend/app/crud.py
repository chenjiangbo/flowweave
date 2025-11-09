import uuid
from sqlmodel import Session, select
from . import models
from datetime import datetime

# 此文件包含所有与数据库交互的 CRUD (Create, Read, Update, Delete) 函数

# -------------------
# Graph CRUD
# -------------------

def get_graph(db: Session, graph_id: uuid.UUID) -> models.Graph | None:
    """
    通过 ID 获取单个流程图的完整信息，并预加载聊天记录。
    """
    statement = select(models.Graph).where(models.Graph.id == graph_id)
    # 使用 .one() 或 .first() 来执行查询
    return db.exec(statement).first()

def get_graphs_by_user(db: Session, user_id: uuid.UUID, skip: int = 0, limit: int = 100) -> list[models.Graph]:
    """
    获取某个用户的所有流程图列表 (不含 flow_data)。
    """
    statement = select(models.Graph).where(models.Graph.owner_id == user_id).offset(skip).limit(limit)
    return db.exec(statement).all()

def create_graph(db: Session, name: str, user_id: uuid.UUID | None = None) -> models.Graph:
    """
    为用户创建一个新的空白流程图。
    """
    db_graph = models.Graph(name=name, owner_id=user_id)
    db.add(db_graph)
    db.commit()
    db.refresh(db_graph)
    return db_graph

def update_graph_flow_data(db: Session, graph_id: uuid.UUID, flow_data: dict) -> models.Graph | None:
    """
    更新流程图的 flow_data。
    """
    db_graph = get_graph(db, graph_id)
    if db_graph:
        db_graph.flow_data = flow_data
        db_graph.updated_at = datetime.utcnow()
        db.add(db_graph)
        db.commit()
        db.refresh(db_graph)
    return db_graph

def update_graph_name(db: Session, graph_id: uuid.UUID, name: str) -> models.Graph | None:
    """
    更新流程图的名称。
    """
    db_graph = get_graph(db, graph_id)
    if db_graph:
        db_graph.name = name
        db_graph.updated_at = datetime.utcnow()
        db.add(db_graph)
        db.commit()
        db.refresh(db_graph)
    return db_graph

def update_graph_draft_data(db: Session, graph_id: uuid.UUID, draft_data: dict) -> models.Graph | None:
    """
    更新流程图的设计稿数据 (draft_data)。
    """
    db_graph = get_graph(db, graph_id)
    if db_graph:
        db_graph.draft_data = draft_data
        db_graph.updated_at = datetime.utcnow()
        db.add(db_graph)
        db.commit()
        db.refresh(db_graph)
    return db_graph

# -------------------
# ChatMessage CRUD
# -------------------

def create_chat_message(db: Session, graph_id: uuid.UUID, role: str, content: str) -> models.ChatMessage:
    """
    在聊天历史中创建一条新消息。
    """
    db_chat_message = models.ChatMessage(graph_id=graph_id, role=role, content=content)
    db.add(db_chat_message)
    db.commit()
    db.refresh(db_chat_message)
    return db_chat_message
