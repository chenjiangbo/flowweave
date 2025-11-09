from typing import List, Optional
from sqlmodel import Field, Relationship, SQLModel, JSON, Column
import uuid
from datetime import datetime

# -------------------
# 用户模型 (User)
# -------------------
class User(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True, index=True)
    email: str = Field(unique=True, index=True)
    password: str
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    graphs: List["Graph"] = Relationship(back_populates="owner")

# -------------------
# 流程图模型 (Graph)
# -------------------
class Graph(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True, index=True)
    name: str
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False) # TODO: Add auto-update logic

    # 使用 JSON 类型来存储 React Flow 的数据
    # 这对应于 PostgreSQL 的 JSONB 或 SQLite 的 TEXT
    flow_data: Optional[dict] = Field(default={}, sa_column=Column(JSON))

    # 新增字段，用于支持“协同模式”
    status: str = Field(default="drafting", nullable=False) # drafting: 设计稿阶段, drawing: 绘图阶段
    draft_data: Optional[dict] = Field(default=None, sa_column=Column(JSON))

    # 关系: 明确所有权
    owner_id: Optional[uuid.UUID] = Field(default=None, foreign_key="user.id")
    owner: Optional[User] = Relationship(back_populates="graphs")

    # 关系: 一个图包含多条聊天记录
    chat_history: List["ChatMessage"] = Relationship(back_populates="graph")


# -------------------
# 聊天消息模型 (ChatMessage)
# -------------------
class ChatMessage(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True, index=True)
    role: str  # "user" or "ai"
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    # 关系: 消息属于哪个图
    graph_id: uuid.UUID = Field(foreign_key="graph.id")
    graph: Graph = Relationship(back_populates="chat_history")

