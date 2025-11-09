<font style="color:rgb(27, 28, 29);">版本: 1.0</font>

<font style="color:rgb(27, 28, 29);">日期: 2025-11-08</font>

<font style="color:rgb(27, 28, 29);">负责人: 陈江波</font>

## <font style="color:rgb(27, 28, 29);">1. 模块概述</font>
<font style="color:rgb(27, 28, 29);">本模块是系统的“中央枢纽”和“记忆中枢”。它负责：</font>

1. <font style="color:rgb(27, 28, 29);">定义所有核心数据的存储结构（使用 Prisma Schema）。</font>
2. <font style="color:rgb(27, 28, 29);">提供安全的 RESTful API 接口，供前端调用。</font>
3. <font style="color:rgb(27, 28, 29);">管理与轻量级 SQLite 数据库的交互。</font>
4. <font style="color:rgb(27, 28, 29);">确保数据安全与用户隔离。</font>

## <font style="color:rgb(27, 28, 29);">2. 最终数据模型 (Prisma Schema)</font>
<font style="color:rgb(27, 28, 29);">这是本模块最核心的设计。我们将使用 Prisma ORM 来管理 SQLite 数据库。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">backend/prisma/schema.prisma</font>`

```plain
// 1. 数据源定义: 使用轻量级的 SQLite
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL") // 从 .env 文件读取数据库路径
}

// 2. Prisma 客户端生成器
generator client {
  provider = "prisma-client-js"
}

// 3. 用户模型 (User)
// 对应模块一 (M1) 的用户认证
model User {
  id        String    @id @default(uuid())
  email     String    @unique
  password  String    // 存储 Lucia Auth 生成的哈希密码
  createdAt DateTime  @default(now())
  
  // 关联: 一个用户可以拥有多个流程图
  graphs    Graph[]
}

// 4. 流程图模型 (Graph)
// 对应 PRD (FR-DM-02) - “我的项目”
model Graph {
  id        String    @id @default(uuid())
  name      String    // 流程图名称，如 "陕再担保业务流"
  
  // 关联: 明确所有权，用于数据隔离
  ownerId   String
  owner     User      @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  // 关键字段: 存储 React Flow 的 JSON 数据
  // (FR-DM-01)
  // Prisma 会自动处理 JSON 字符串和对象的转换
  flowData  Json?

  // 关联: 一个图对应一个完整的聊天历史
  chatHistory ChatMessage[]
}

// 5. 聊天消息模型 (ChatMessage)
// 对应 PRD (FR-DM-06) - 提示词历史保存
model ChatMessage {
  id        String    @id @default(uuid())

  // 关联: 消息属于哪个图
  graphId   String
  graph     Graph     @relation(fields: [graphId], references: [id], onDelete: Cascade)

  // 角色: "user" (用户提示词) 或 "ai" (AI 的回复)
  role      String    
  
  // 内容:
  // - role="user": 存储用户输入的文本提示词
  // - role="ai": 存储 AI 生成的 JSON (以字符串形式) 或错误信息
  content   String    
  
  createdAt DateTime  @default(now())
}
```

## <font style="color:rgb(27, 28, 29);">3. 核心 API 接口设计 (OpenAPI 规范)</font>
<font style="color:rgb(27, 28, 29);">这些是前端画布和 AI 引擎交互的“契约”。所有 API 均以 </font>`<font style="color:rgb(68, 71, 70);">/api</font>`<font style="color:rgb(27, 28, 29);"> 为前缀。</font>

### `<font style="color:rgb(68, 71, 70);">GET /api/graphs/{id}</font>`
+ **<font style="color:rgb(27, 28, 29);">描述</font>**<font style="color:rgb(27, 28, 29);">: 获取单个流程图的</font>**<font style="color:rgb(27, 28, 29);">所有</font>**<font style="color:rgb(27, 28, 29);">数据，用于加载画布。</font>
+ **<font style="color:rgb(27, 28, 29);">PRD 对应</font>**<font style="color:rgb(27, 28, 29);">: </font>`<font style="color:rgb(68, 71, 70);">FR-DM-02</font>`<font style="color:rgb(27, 28, 29);"> (加载), </font>`<font style="color:rgb(68, 71, 70);">FR-DM-06</font>`<font style="color:rgb(27, 28, 29);"> (加载提示词历史)。</font>
+ **<font style="color:rgb(27, 28, 29);">认证</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">安全</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">检查 </font>`<font style="color:rgb(68, 71, 70);">graph.ownerId === request.user.id</font>`<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">响应 (200 OK)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "id": "g-uuid-12345",
  "name": "陕再担保业务流-V2",
  "updatedAt": "2025-11-08T10:30:00Z",
  "flowData": {
    "nodes": [
      { "id": "n1", "position": { "x": 0, "y": 0 }, "data": { "label": "开始" } }
    ],
    "edges": []
  },
  "chatHistory": [
    {
      "id": "c-uuid-001",
      "role": "user",
      "content": "帮我创建一个流程图，描述...",
      "createdAt": "2025-11-08T10:20:00Z"
    },
    {
      "id": "c-uuid-002",
      "role": "ai",
      "content": "{\"nodes\":[...], \"edges\":[...]}",
      "createdAt": "2025-11-08T10:20:05Z"
    }
  ]
}
```

+ **<font style="color:rgb(27, 28, 29);">响应 (403 Forbidden)</font>**<font style="color:rgb(27, 28, 29);">: 如果 </font>`<font style="color:rgb(68, 71, 70);">ownerId</font>`<font style="color:rgb(27, 28, 29);"> 不匹配。</font>
+ **<font style="color:rgb(27, 28, 29);">响应 (404 Not Found)</font>**<font style="color:rgb(27, 28, 29);">: 如果 </font>`<font style="color:rgb(68, 71, 70);">id</font>`<font style="color:rgb(27, 28, 29);"> 不存在。</font>

### `<font style="color:rgb(68, 71, 70);">PUT /api/graphs/{id}/flow</font>`
+ **<font style="color:rgb(27, 28, 29);">描述</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">手动保存</font>**<font style="color:rgb(27, 28, 29);">画布。当用户在编辑器中拖拽节点、修改属性后，点击“保存”按钮时调用。</font>
+ **<font style="color:rgb(27, 28, 29);">PRD 对应</font>**<font style="color:rgb(27, 28, 29);">: </font>`<font style="color:rgb(68, 71, 70);">FR-DM-01</font>`<font style="color:rgb(27, 28, 29);"> (保存)。</font>
+ **<font style="color:rgb(27, 28, 29);">认证</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">安全</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">检查 </font>`<font style="color:rgb(68, 71, 70);">graph.ownerId === request.user.id</font>`<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">请求体 (Request Body)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "flowData": {
    "nodes": [ /* ...用户修改后的完整节点列表... */ ],
    "edges": [ /* ...用户修改后的完整边列表... */ ]
  }
}
```

+ **<font style="color:rgb(27, 28, 29);">响应 (200 OK)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "success": true,
  "updatedAt": "2025-11-08T10:35:00Z"
}
```

_<font style="color:rgb(27, 28, 29);">(注意: 模块三 (M3) 将会定义 </font>_`_<font style="color:rgb(68, 71, 70);">POST /api/graphs/{id}/chat</font>_`_<font style="color:rgb(27, 28, 29);"> 接口，该接口也会</font>__**<font style="color:rgb(27, 28, 29);">自动</font>**__<font style="color:rgb(27, 28, 29);">更新 </font>_`_<font style="color:rgb(68, 71, 70);">flowData</font>_`_<font style="color:rgb(27, 28, 29);">，但触发点是 AI，而非用户手动保存)</font>_

## <font style="color:rgb(27, 28, 29);">4. 数据库文件管理 (SQLite)</font>
+ **<font style="color:rgb(27, 28, 29);">数据库路径</font>**<font style="color:rgb(27, 28, 29);">: 数据库将是一个单独的文件。</font>
+ **<font style="color:rgb(27, 28, 29);">环境变量</font>**<font style="color:rgb(27, 28, 29);">: 在 </font>`<font style="color:rgb(68, 71, 70);">backend/.env</font>`<font style="color:rgb(27, 28, 29);"> 文件中定义:</font>

```plain
DATABASE_URL="file:./data/data.db"
```

+ **<font style="color:rgb(27, 28, 29);">Docker 卷映射</font>**<font style="color:rgb(27, 28, 29);">: 在 </font>`<font style="color:rgb(68, 71, 70);">docker-compose.yml</font>`<font style="color:rgb(27, 28, 29);"> 中，</font>`<font style="color:rgb(68, 71, 70);">backend-api</font>`<font style="color:rgb(27, 28, 29);"> 服务必须包含一个卷映射，以确保 </font>`<font style="color:rgb(68, 71, 70);">data.db</font>`<font style="color:rgb(27, 28, 29);"> 文件持久化在宿主机上，防止容器重建时数据丢失。</font>

```plain
volumes:
  - ./backend:/app
  - /app/node_modules
  - ./data:/app/data  # 关键: 将宿主机的 ./data 目录映射到容器的 /app/data
```

+ **<font style="color:rgb(27, 28, 29);">Git 忽略</font>**<font style="color:rgb(27, 28, 29);">: 宿主机的 </font>`<font style="color:rgb(68, 71, 70);">./data/</font>`<font style="color:rgb(27, 28, 29);"> 目录</font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">被添加到 </font>`<font style="color:rgb(68, 71, 70);">.gitignore</font>`<font style="color:rgb(27, 28, 29);"> 文件中，以防止将数据库文件提交到代码库。</font>

```plain
# .gitignore
/data/
*.db
```

## <font style="color:rgb(27, 28, 29);">5. 迁移策略 (Prisma Migrate)</font>
+ **<font style="color:rgb(27, 28, 29);">开发环境</font>**<font style="color:rgb(27, 28, 29);">:</font>
    1. <font style="color:rgb(27, 28, 29);">修改 </font>`<font style="color:rgb(68, 71, 70);">schema.prisma</font>`<font style="color:rgb(27, 28, 29);">。</font>
    2. <font style="color:rgb(27, 28, 29);">运行 </font>`<font style="color:rgb(68, 71, 70);">npx prisma migrate dev --name "your_change_description"</font>`<font style="color:rgb(27, 28, 29);">。</font>
    3. <font style="color:rgb(27, 28, 29);">Prisma 会自动生成 SQL 迁移文件，并更新 </font>`<font style="color:rgb(68, 71, 70);">data/data.db</font>`<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">生产环境</font>**<font style="color:rgb(27, 28, 29);">:</font>
    1. `<font style="color:rgb(68, 71, 70);">Dockerfile</font>`<font style="color:rgb(27, 28, 29);"> (或启动脚本) 中包含的命令 </font>`<font style="color:rgb(68, 71, 70);">npx prisma migrate deploy</font>`<font style="color:rgb(27, 28, 29);">。</font>
    2. <font style="color:rgb(27, 28, 29);">此命令</font>**<font style="color:rgb(27, 28, 29);">不会</font>**<font style="color:rgb(27, 28, 29);">生成新迁移，它只会</font>**<font style="color:rgb(27, 28, 29);">应用</font>**`<font style="color:rgb(68, 71, 70);">prisma/migrations</font>`<font style="color:rgb(27, 28, 29);"> 目录中所有尚未应用的迁移，确保生产数据库结构与代码保持一致。</font>

## <font style="color:rgb(27, 28, 29);">6. 错误处理与安全</font>
+ **<font style="color:rgb(27, 28, 29);">认证 (M1)</font>**<font style="color:rgb(27, 28, 29);">: 所有 </font>`<font style="color:rgb(68, 71, 70);">/api/graphs/*</font>`<font style="color:rgb(27, 28, 29);"> 路由必须受 </font>`<font style="color:rgb(68, 71, 70);">Lucia Auth</font>`<font style="color:rgb(27, 28, 29);"> 中间件保护。请求头中无有效 </font>`<font style="color:rgb(68, 71, 70);">Authorization</font>`<font style="color:rgb(27, 28, 29);"> (JWT) 的将返回 </font>`<font style="color:rgb(68, 71, 70);">401 Unauthorized</font>`<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">授权 (本模块)</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - **<font style="color:rgb(27, 28, 29);">核心安全原则</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">绝不允许</font>**<font style="color:rgb(27, 28, 29);">一个用户访问另一个用户的数据。</font>
    - **<font style="color:rgb(27, 28, 29);">实现</font>**<font style="color:rgb(27, 28, 29);">: 在所有需要 </font>`<font style="color:rgb(68, 71, 70);">{id}</font>`<font style="color:rgb(27, 28, 29);"> (如 </font>`<font style="color:rgb(68, 71, 70);">GET /graphs/{id}</font>`<font style="color:rgb(27, 28, 29);">) 的 API 控制器中，第一步就是从数据库查询：</font>

```plain
const graph = await prisma.graph.findUnique({ where: { id: req.params.id } });
if (!graph) {
  return reply.status(404).send({ error: "Graph not found" });
}
if (graph.ownerId !== request.user.id) {
  return reply.status(403).send({ error: "Forbidden" }); // 关键!
}
// ... 授权通过，继续执行 ...
```

+ **<font style="color:rgb(27, 28, 29);">输入验证</font>**<font style="color:rgb(27, 28, 29);">: 对所有 </font>`<font style="color:rgb(68, 71, 70);">PUT</font>`<font style="color:rgb(27, 28, 29);"> / </font>`<font style="color:rgb(68, 71, 70);">POST</font>`<font style="color:rgb(27, 28, 29);"> 请求的 </font>`<font style="color:rgb(68, 71, 70);">body</font>`<font style="color:rgb(27, 28, 29);"> 进行验证（Fastify 原生支持 JSON Schema 验证），确保 </font>`<font style="color:rgb(68, 71, 70);">flowData</font>`<font style="color:rgb(27, 28, 29);"> 结构正确，防止脏数据入库。</font>

