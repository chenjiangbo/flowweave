# 1. 使用官方 Python 镜像作为基础
FROM python:3.11-slim

# 2. 设置环境变量
# - PYTHONUNBUFFERED: 确保 print 输出能立即发送到终端，便于调试
# - PYTHONDONTWRITEBYTECODE: 防止 Python 写入 .pyc 文件
ENV PYTHONUNBUFFERED 1
ENV PYTHONDONTWRITEBYTECODE 1

# 3. 设置工作目录
WORKDIR /app

# 4. 安装依赖
# - 首先只复制 requirements.txt，利用 Docker 的层缓存机制
# - 只有当 requirements.txt 变动时，才会重新执行 pip install
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade -r requirements.txt

# 5. 复制项目代码
# 将当前目录下的所有文件复制到工作目录 /app
COPY . .

# 6. 暴露端口 (端口号将由 docker-compose 动态传入)
# EXPOSE ${BACKEND_PORT}

# 7. 启动命令
# 使用 uvicorn 启动 FastAPI 应用
# --host 0.0.0.0: 允许从容器外部访问
# --port: 端口号从环境变量读取
# --reload: 开发模式下，代码变更时自动重启服务
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "5001", "--reload"]
