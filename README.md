# FlowWeaver 开发指南

轻量级 AI 驱动流程图编辑器，包含 React 前端、Fastify + Prisma（SQLite）后端以及 Vertex AI 集成。

## 目录初始化
```bash
git clone <repo>
cd FlowWeaver
cp .env.example .env        # 填写 Vertex / GCP / 端口等变量
cd backend && npm install   # 安装后端依赖
cd ../frontend && npm install
```

## 运行方式
1. **数据库迁移（首次）**
   ```bash
   cd backend
   npx prisma migrate dev --name init
   npx prisma generate
   ```
2. **Docker 启动开发栈**
   ```bash
   cd ..
   docker compose up backend-api frontend-client
   ```
   - Fastify `http://localhost:5000`
   - Vite `http://localhost:3000`
   - `backend/prisma/dev.db` 为 SQLite 数据文件，随源码持久化
3. **直接在宿主机调试（可选）**
   ```bash
   cd backend && npm run dev
   cd frontend && npm run dev -- --host
   ```

## 环境变量
关键信息存放在 `.env`（详见 `.env.example`）：
- `DATABASE_URL=file:./prisma/dev.db`
- `GEMINI_MODEL=gemini-2.5-pro`
- `GOOGLE_CLOUD_PROJECT=my-gemini-cli-project-474916`
- `GCP_KEYFILE_HOST_PATH`：宿主机 GCP 证书路径
- `GOOGLE_APPLICATION_CREDENTIALS=/secrets/gcp.json`：容器内映射路径
- `FRONTEND_PORT` / `BACKEND_PORT`

## 常用命令
| 场景 | 命令 |
| --- | --- |
| 后端单元测试 | `cd backend && npm run test -- --run` |
| Prisma 迁移 | `cd backend && npx prisma migrate dev --name <desc>` |
| 重新构建容器镜像 | `docker compose build backend-api frontend-client` |

## 功能概览（MVP）
- 聊天输入调用 Vertex AI（开发模式使用 mock）并返回节点 JSON。
- Graph API：`GET/POST/PUT/DELETE /api/graphs`，数据存储于 SQLite。
- 前端：可创建/选择 Graph，提交 Prompt，查看响应 JSON 并触发保存。

更多迭代细节请参阅 `docs/开发计划.md` 与 `docs/迭代计划-Sprint0.md`。
