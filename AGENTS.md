# Repository Guidelines

## Project Structure & Module Organization
- `frontend/`: Vite + React 18 UI. Canvas nodes stay in `src/components/canvas/`, shared Zustand stores in `src/stores/`, and API helpers in `src/utils/api.ts`.
- `backend/`: Fastify + TypeScript service. HTTP handlers belong in `src/routes/`, validation in `src/schemas/`, and Prisma assets under `prisma/` (`schema.prisma`, `migrations/`). `.env` holds `DATABASE_URL`, Supabase, and Gemini keys.
- `docs/`: Product and module specs (M1–M5); treat them as source of truth before coding. Root `docker-compose.yml` 仅挂载 backend/frontend 两个服务，SQLite 数据文件直接随源码卷一起共享。

## 设计与范围约束
- `docs/` 下的设计文档仅作参考，遇到与现实投入不符的高性能、高复杂度方案可下调或改写，但需在 PR 描述中说明取舍。
- 产品只在小团队内部使用，优先保证可维护性和直观体验，不为极端规模做过度优化。
- 拒绝“为功能而功能”：若文档要求明显增加实现复杂度、引入难以维护的依赖或拖慢 MVP 节奏，先交付精简版本，待验证价值后再扩展。

## Build, Test, and Development Commands
- `cd frontend && npm install && npm run dev -- --host`: spins up the Vite dev server for the React Flow canvas.
- `cd backend && npm install && npm run dev`: starts Fastify with nodemon and regenerates Prisma types on change.
- `cd backend && npx prisma migrate dev --name "<change>"`: records schema updates and syncs the local SQLite file (`prisma/dev.db`).
- `npm run build` (frontend or backend): produces deployable bundles.
- 首次执行或更新依赖后，务必在宿主机 `cd backend && npm install`、`cd frontend && npm install`，再运行 `docker compose up backend-api frontend-client`（容器只负责跑进程，依赖来自宿主机 node_modules）；SQLite 文件驻留在 `backend/prisma/dev.db`，自动持久化到宿主机。

## Coding Style & Naming Conventions
Ship TypeScript everywhere, stick to ES modules, async/await, and 2-space indentation (Prettier default). React components, Zustand stores, and Prisma models are `PascalCase`; hooks and helpers are `camelCase`; environment constants stay `SCREAMING_SNAKE_CASE`. Keep React Flow node IDs (`phaseHeader`, `mainTaskCell`, etc.) stable so serialized `flowData` stays diffable.

## Testing Guidelines
Frontend specs should rely on Vitest + Testing Library (render custom nodes, stores, and serialization helpers). Backend specs should hit Fastify handlers through `app.inject`/Supertest and stub Prisma with the SQLite test DB or `docker compose up db`. Run `npm run test` inside the package you are touching, target ≥80 % statement coverage, name files `<feature>.test.ts[x]`, and reset the database between runs with `npx prisma migrate reset --force`.

## Commit & Pull Request Guidelines
No Git history ships with this snapshot, so adopt Conventional Commits (`feat(backend-auth): …`) and keep scopes aligned with modules (M1–M5). Every PR must describe the problem, the spec requirement addressed (link to the doc section), testing evidence, and screenshots/GIFs for canvas work. Keep diffs focused and request review from the module owner.

## Security & Configuration Tips
Duplicate `.env.example` when onboarding, never commit real Supabase or Gemini secrets, and rotate tokens after demos. Authorize every `/api/graphs/:id` call by checking `ownerId` before returning `flowData`. Scrub customer data from uploads, and prefer Docker or Supabase service accounts when sharing repro steps.

##其他
- 当我发现问题、bug、报错，你先要分析原因（必要时查看代码和日志），然后向我解释原因，并提出修改思路（不要发给我大量的代码），经过我运行后再进行修改
- 未经我允许不能删除数据库里的数据，不要运行docker compose down --volumes，这会导致数据完全丢失
- 当我提出需求，你先给出修改思路（但不要发给我大量代码），我同意后你方可修改代码。未经过我的允许不得擅自修改代码
- When proposing code changes, only describe the implementation idea and expected outcome. Do not show the user large blocks of code unless they ask for it.
- All programs must be executed inside the appropriate Docker container, not on the host machine.
- 你可以执行命令启动Docker和运行其他docker命令，也可以运行其他shel命令,不需要经过我的允许
- 请使用中文跟我沟通
- 不允许你在编码时自定义异常类型，包装其他异常，需要根据原始异常的错误来显示错误日志
- 在修改.env或其他重要配置文件（尤其是文件不在 git 上，本地仅一份）之前要先进行备份
- 编码时需要注意，我们不需要能够处理各种情况的所谓“健壮”代码，那只会为程序埋下隐患，我们需要实现程序设计逻辑的精准代码，如果实际运行的逻辑不是我们设想的，那就应该报错，而且不是让代码适应所有可能的情况
- 进行 docker 配置或执行（包括让我执行） docker 命令的时候，需要考虑这些操作是否会导致数据丢失，如果会导致丢失，需要提前跟我说明
- Do not commit changes unless the user explicitly asks. When there are pending changes, inform the user and wait for their instruction to commit.
- 请使用中文跟我沟通
