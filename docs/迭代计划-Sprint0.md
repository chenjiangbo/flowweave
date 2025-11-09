# Sprint 0 迭代计划（本周）

## 1. 迭代目标
- 打通基础开发环境（本地 npm 安装 + Docker 热更新）并保持 Vertex AI/GCP 配置可用。
- 交付一个可运行的后端骨架：提供 `/api/health`、`/api/graphs`（列表/新增）的最小能力，并为后续 Chat/Graph 功能预留结构。
- 在前端提供最小的调试 UI（聊天输入 + JSON 预览），方便后续联调。

## 2. 关键任务分解
| 编号 | 工作项 | 说明 | 负责人 | 状态 |
| --- | --- | --- | --- | --- |
| S0-01 | 本地依赖安装与 Docker 验证 | 在宿主机 `backend/`、`frontend/` 执行 `npm install`，再 `docker compose up backend-api frontend-client` 验证热更新链路。 | 全体 | ✅ 已完成 |
| S0-02 | SQLite & Prisma 初始化 | 运行 `npx prisma migrate dev --name init` 生成 `prisma/dev.db`，完成 `prisma generate`。 | 后端 | ✅ 已完成 |
| S0-03 | Graph API 最小实现 | `GET /api/graphs`、`POST /api/graphs` 连接 SQLite，并将 `flowData` 存为字符串；补充错误处理与测试。 | 后端 | ⏳ 进行中 |
| S0-04 | Chat API 占位 | `/api/chat` 接收 prompt，调用 Vertex service（可先 mock），返回可被 React Flow 解析的 JSON 结构。 | 后端 | ⏳ 待办 |
| S0-05 | 前端调试面板 | Vite 页面提供聊天输入、调用 `/api/chat`、展示 JSON 结果的基础 UI。 | 前端 | ✅ 已有初版，待后续增强 |
| S0-06 | 文档与指南更新 | `AGENTS.md`、`docs/开发计划.md` 同步轻量化策略、.env 变量、运行方式。 | 文档 | ✅ 已完成 |

## 3. 里程碑 & 交付物
- **里程碑 M0（今日）**：S0-01/S0-02/S0-06 完成，仓库可一键拉起。
- **里程碑 M1（明日）**：S0-03/S0-04 完成，可通过 curl 体验 Graph 新增与 Chat mock。
- **里程碑 M2（本周末）**：S0-05 强化、错误提示与 README 更新，准备进入 Sprint 1（AI 工作流）。

## 4. 风险与缓解
- **Vertex 凭证**：若未提前复制 GCP JSON，Chat API 会失败 => 在 `.env` 中明确路径并在容器内挂载 `/secrets/gcp.json`。
- **依赖冲突**：Fastify 插件需与 v4 兼容，锁定 `@fastify/cors@8.x`、`@fastify/sensible@5.x`、`@fastify/formbody@7.x`。
- **SQLite JSON 存储**：字段使用 `TEXT`，入库前 `JSON.stringify`，出库 `JSON.parse`，避免 Prisma 对 JSON 类型的限制。

## 5. 后续展望
完成 Sprint 0 后，Sprint 1 将重点处理：
1. Vertex Prompt 模版与解析器。
2. React Flow 画布与节点类型。
3. Graph 与 Chat 版本管理 / 历史记录。
