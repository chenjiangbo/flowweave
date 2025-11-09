from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from . import router, database

# 应用启动和关闭时的生命周期事件
@asynccontextmanager
async def lifespan(app: FastAPI):
    # 应用启动时
    print("应用启动...")
    # 为开发方便，在此处创建数据库表（在生产中由 Alembic 管理）
    # database.create_db_and_tables() 
    yield
    # 应用关闭时
    print("应用关闭...")


app = FastAPI(
    title="FlowWeaver API",
    description="Backend service for FlowWeaver, an AI-driven VSM and flowchart tool.",
    version="1.0.0",
    lifespan=lifespan
)

# 配置 CORS 中间件
# 这是为了允许前端应用 (来自不同源) 调用后端 API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 在生产环境中应替换为前端的实际 URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 包含 API 路由
app.include_router(router.api_router, prefix="/api")

@app.get("/api/health", tags=["Health"])
def health_check():
    """
    健康检查接口，确认服务是否正常运行。
    """
    return {"status": "ok"}

