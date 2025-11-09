import os
from sqlmodel import create_engine, SQLModel
from dotenv import load_dotenv

# 加载 .env 文件中的环境变量, 并强制覆盖
# 这主要用于本地开发，在 Docker 中，环境变量会直接注入
load_dotenv(override=True)

# 从环境变量中获取数据库 URL
# 如果环境变量不存在，则使用一个默认的本地文件路径
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./flowweaver.db")

# 创建数据库引擎
# connect_args 是 SQLite 特有的配置，允许多个线程共享同一个连接
engine = create_engine(DATABASE_URL, echo=True, connect_args={"check_same_thread": False})

def create_db_and_tables():
    """
    (重新)创建数据库和所有表。
    仅在初次设置或需要完全重置时调用。
    """
    SQLModel.metadata.create_all(engine)

if __name__ == "__main__":
    # 可以通过直接运行此文件来初始化数据库
    print("正在初始化数据库...")
    create_db_and_tables()
    print("数据库初始化完成。")
