<font style="color:rgb(27, 28, 29);">版本: 1.0</font>

<font style="color:rgb(27, 28, 29);">日期: 2025-11-08</font>

<font style="color:rgb(27, 28, 29);">负责人: 陈江波</font>

## <font style="color:rgb(27, 28, 29);">1. 模块概述</font>
<font style="color:rgb(27, 28, 29);">本模块负责处理所有与 AI 的交互。它有两个主要职责：</font>

1. **<font style="color:rgb(27, 28, 29);">初始生成</font>**<font style="color:rgb(27, 28, 29);">: 将用户的初始文本描述（如 VSM 业务流）转换为 M4 画布所需的完整 </font>`<font style="color:rgb(68, 71, 70);">flowData</font>`<font style="color:rgb(27, 28, 29);"> JSON。</font>
2. **<font style="color:rgb(27, 28, 29);">对话式调整</font>**<font style="color:rgb(27, 28, 29);">: 理解用户后续的“修改指令”（如“把A节点变红”），并生成一个</font>**<font style="color:rgb(27, 28, 29);">全新的</font>**<font style="color:rgb(27, 28, 29);">、</font>**<font style="color:rgb(27, 28, 29);">完整的</font>**`<font style="color:rgb(68, 71, 70);">flowData</font>`<font style="color:rgb(27, 28, 29);"> JSON 来反映这些更改。</font>

<font style="color:rgb(27, 28, 29);">本模块的核心是 </font>`<font style="color:rgb(68, 71, 70);">POST /api/graphs/{id}/chat</font>`<font style="color:rgb(27, 28, 29);"> 接口及其背后的“超级提示词”(Super-Prompt) 构造逻辑。</font>

## <font style="color:rgb(27, 28, 29);">2. UI/UX 交互设计 (前端)</font>
<font style="color:rgb(27, 28, 29);">(本模块涉及的前端组件)</font>

+ **<font style="color:rgb(27, 28, 29);">聊天面板 (</font>**`**<font style="color:rgb(68, 71, 70);">ChatPanel.tsx</font>**`**<font style="color:rgb(27, 28, 29);">)</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - **<font style="color:rgb(27, 28, 29);">PRD 对应</font>**<font style="color:rgb(27, 28, 29);">: </font>`<font style="color:rgb(68, 71, 70);">FR-AI-01</font>`<font style="color:rgb(27, 28, 29);">, </font>`<font style="color:rgb(68, 71, 70);">FR-AI-09</font>`
    - <font style="color:rgb(27, 28, 29);">一个可折叠的侧边栏。</font>
    - **<font style="color:rgb(27, 28, 29);">聊天历史区</font>**<font style="color:rgb(27, 28, 29);">: 循环渲染 </font>`<font style="color:rgb(68, 71, 70);">ChatStore</font>`<font style="color:rgb(27, 28, 29);"> 中的消息列表（</font>`<font style="color:rgb(68, 71, 70);">ChatMessage[]</font>`<font style="color:rgb(27, 28, 29);">）。</font>
        * `<font style="color:rgb(68, 71, 70);">role: 'user'</font>`<font style="color:rgb(27, 28, 29);"> 的消息（用户提示词）右对齐。</font>
        * `<font style="color:rgb(68, 71, 70);">role: 'ai'</font>`<font style="color:rgb(27, 28, 29);"> 的消息（AI 的 JSON 回复）左对齐，但</font>**<font style="color:rgb(27, 28, 29);">不显示</font>**<font style="color:rgb(27, 28, 29);">。我们只显示 </font>`<font style="color:rgb(68, 71, 70);">role: 'user'</font>`<font style="color:rgb(27, 28, 29);"> 的消息，或者显示 AI 的“文字性”回复（如果 AI 回复出错）。</font>_<font style="color:rgb(27, 28, 29);">（设计决策：AI 的成功回复就是图形更新，不需要在聊天中显示 JSON）。</font>_
    - **<font style="color:rgb(27, 28, 29);">聊天输入框</font>**<font style="color:rgb(27, 28, 29);">: 包含一个 </font>`<font style="color:rgb(68, 71, 70);">textarea</font>`<font style="color:rgb(27, 28, 29);"> 和一个“发送”按钮（在 AI 响应时显示“加载中”）。</font>
+ **<font style="color:rgb(27, 28, 29);">状态管理 (</font>**`**<font style="color:rgb(68, 71, 70);">ChatStore.ts</font>**`**<font style="color:rgb(27, 28, 29);">)</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - <font style="color:rgb(27, 28, 29);">使用 Zustand 创建 </font>`<font style="color:rgb(68, 71, 70);">useChatStore</font>`<font style="color:rgb(27, 28, 29);">。</font>
    - `<font style="color:rgb(68, 71, 70);">messages: ChatMessage[]</font>`
    - `<font style="color:rgb(68, 71, 70);">loadHistory(graphId)</font>`<font style="color:rgb(27, 28, 29);">: 调用 M2 接口 (</font>`<font style="color:rgb(68, 71, 70);">GET /api/graphs/{id}</font>`<font style="color:rgb(27, 28, 29);">)，并将 </font>`<font style="color:rgb(68, 71, 70);">chatHistory</font>`<font style="color:rgb(27, 28, 29);"> 填充到 </font>`<font style="color:rgb(68, 71, 70);">messages</font>`<font style="color:rgb(27, 28, 29);"> 状态。</font>
    - `<font style="color:rgb(68, 71, 70);">addMessage(message: ChatMessage)</font>`<font style="color:rgb(27, 28, 29);">: 将新消息（用户或 AI 的）添加到 </font>`<font style="color:rgb(68, 71, 70);">messages</font>`<font style="color:rgb(27, 28, 29);"> 列表。</font>
    - `<font style="color:rgb(68, 71, 70);">sendMessage(graphId: string, prompt: string)</font>`<font style="color:rgb(27, 28, 29);">: 核心 action，负责调用 M3 的 API。</font>

## <font style="color:rgb(27, 28, 29);">3. 核心 API 接口 (</font>`<font style="color:rgb(68, 71, 70);">POST /api/graphs/{id}/chat</font>`<font style="color:rgb(27, 28, 29);">)</font>
<font style="color:rgb(27, 28, 29);">这是本模块</font>**<font style="color:rgb(27, 28, 29);">唯一</font>**<font style="color:rgb(27, 28, 29);">的后端 API 接口。</font>

+ **<font style="color:rgb(27, 28, 29);">PRD 对应</font>**<font style="color:rgb(27, 28, 29);">: </font>`<font style="color:rgb(68, 71, 70);">FR-AI-08</font>`<font style="color:rgb(27, 28, 29);"> (对话式调整), </font>`<font style="color:rgb(68, 71, 70);">FR-DM-06</font>`<font style="color:rgb(27, 28, 29);"> (提示词历史保存)。</font>
+ **<font style="color:rgb(27, 28, 29);">认证</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">。</font>
+ **<font style="color:rgb(27, 28, 29);">安全</font>**<font style="color:rgb(27, 28, 29);">: </font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">检查 </font>`<font style="color:rgb(68, 71, 70);">graph.ownerId === request.user.id</font>`<font style="color:rgb(27, 28, 29);"> (M2 逻辑)。</font>
+ **<font style="color:rgb(27, 28, 29);">请求体 (Request Body)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "prompt": "用户输入的最新指令文本"
}
```

+ **<font style="color:rgb(27, 28, 29);">响应 (200 OK - 成功)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "newFlowData": { /* ... AI 生成的全新、完整的 flowData JSON ... */ },
  "newUserMessage": { /* ... 存入数据库的用户消息对象 ... */ },
  "newAiMessage": { /* ... 存入数据库的 AI 消息对象 (content 为 JSON 字符串) ... */ }
}
```

+ **<font style="color:rgb(27, 28, 29);">响应 (400 Bad Request - AI 解析失败)</font>**<font style="color:rgb(27, 28, 29);">:</font>

```plain
{
  "error": "AI 未能生成有效的 JSON。请尝试换一种说法。",
  "rawAiResponse": "AI 返回的错误文本（非 JSON）"
}
```

## <font style="color:rgb(27, 28, 29);">4. 后端核心逻辑 (API 控制器实现)</font>
<font style="color:rgb(27, 28, 29);">这是本模块的“发动机”——</font>`<font style="color:rgb(68, 71, 70);">chat</font>`<font style="color:rgb(27, 28, 29);"> 接口的后端控制器逻辑。</font>

```plain
// 文件: backend/src/controllers/graphController.ts
// 伪代码

async function handleChat(request, reply) {
  // 1. 认证 & 授权 (M1 & M2)
  const userId = request.user.id;
  const graphId = request.params.id;
  const { prompt } = request.body;

  const graph = await prisma.graph.findUnique({
    where: { id: graphId },
    include: { chatHistory: { orderBy: { createdAt: 'asc' } } } // 获取有序历史
  });

  if (!graph) return reply.status(404).send({ error: "Graph not found" });
  if (graph.ownerId !== userId) return reply.status(403).send({ error: "Forbidden" });

  // 2. 构造 "超级提示词" (Super-Prompt)
  // 这是本模块最关键的资产
  const currentFlowData = graph.flowData || {}; // 如果是新图，则为空对象
  const chatHistory = graph.chatHistory;
  
  const superPrompt = buildSuperPrompt(currentFlowData, chatHistory, prompt);

  // 3. 调用 AI (Gemini 1.5 Pro)
  let aiResponseText;
  try {
    // (此处为调用 Gemini API 的逻辑)
    aiResponseText = await geminiApi.generateContent(superPrompt);
    
    // (可选) Gemini 的 JSON 模式
    // const result = await geminiModel.generateContent({
    //   ...superPrompt,
    //   generationConfig: { responseMimeType: "application/json" }
    // });
    // aiResponseText = result.response.text;

  } catch (aiError) {
    return reply.status(500).send({ error: "AI service failed", details: aiError.message });
  }

  // 4. 验证 & 解析 AI 响应
  let newFlowData;
  try {
    // AI 必须返回纯 JSON 字符串
    newFlowData = JSON.parse(aiResponseText);
    // TODO: 在此处添加一个 Zod 或 Ajv 验证器，确保 newFlowData 符合 M4 的 Node/Edge 结构
  } catch (parseError) {
    // AI 返回了无效 JSON (如 "I'm sorry..." 或格式错误)
    return reply.status(400).send({
      error: "AI 未能生成有效的 JSON。请尝试换一种说法。",
      rawAiResponse: aiResponseText
    });
  }

  // 5. 持久化 (M2 数据库)
  const [userMessage, aiMessage] = await prisma.$transaction([
    // a. 存储用户的新提示词
    prisma.chatMessage.create({
      data: { graphId, role: "user", content: prompt }
    }),
    // b. 存储 AI 的 JSON 响应 (作为字符串)
    prisma.chatMessage.create({
      data: { graphId, role: "ai", content: aiResponseText }
    }),
    // c. 更新图的“当前状态”
    prisma.graph.update({
      where: { id: graphId },
      data: { flowData: newFlowData, updatedAt: new Date() }
    })
  ]);

  // 6. 响应前端
  reply.send({
    newFlowData: newFlowData, // M4 画布需要这个来更新
    newUserMessage: userMessage, // M3 ChatStore 需要
    newAiMessage: aiMessage     // M3 ChatStore 需要
  });
}
```

## <font style="color:rgb(27, 28, 29);">5. “超级提示词” (Super-Prompt) 模板</font>
<font style="color:rgb(27, 28, 29);">这是我们注入 AI 大脑的“系统规则”。</font>

```plain
你是一个专业的 VSM (价值流图) 和流程图编辑助手。
你的唯一任务是根据用户的指令，生成并返回一个**完整、有效、纯粹的 JSON 对象**。

### 规则
1.  **JSON 唯一**: 你的回复**必须**是一个 JSON 对象。**绝对不能**包含 `json` 标记、注释或任何 JSON 之外的解释性文本。
2.  **完整性**: 你不能只返回修改的部分。你必须返回**完整的**、**全新的** `flowData` 对象，包含所有的 `nodes` 和 `edges`。
3.  **遵循 M4 契约**: 你生成的 `nodes` 必须遵循以下 `type` 和 `data` 结构：
    * `{ type: 'phaseHeader', data: { phaseNumber: string, label: string } }` (VSM 顶部箭头标题)
    * `{ type: 'swimlaneHeader', data: { label: string } }` (VSM 左侧垂直标题)
    * `{ type: 'inputCell', data: { items: string[] } }` (输入单元格)
    * `{ type: 'outputCell', data: { items: string[] } }` (输出单元格)
    * `{ type: 'mainTaskCell', data: { steps: { id: string, department: string, title: string }[] } }` (核心任务单元格)
    * (可以补充其他标准节点，如 `type: 'default'`, `type: 'input'`)
4.  **布局 (Layout)**:
    * **所有**节点都**必须**有一个 `position: { x: number, y: number }` 字段。
    * **初始生成**: 如果 [当前图形状态] 为空，你必须基于 VSM 逻辑（阶段为列，泳道为行）自动生成一个合理的网格布局。
    * **修改**: 如果用户没有指定位置，请在修改时尽量保持现有布局的合理性。

---
### 上下文 1: 聊天历史 (按时间顺序)

{{chat_history_placeholder}}

---
### 上下文 2: 当前图形状态 (JSON)
(如果为空 `{}`, 表示这是初始生成)

{{current_flow_data_placeholder}}

---
### 上下文 3: 用户最新指令

{{user_new_prompt_placeholder}}
```

## <font style="color:rgb(27, 28, 29);">6. 数据模型 (Prisma)</font>
+ <font style="color:rgb(27, 28, 29);">本模块主要使用和更新在 M2 中定义的 </font>`<font style="color:rgb(68, 71, 70);">Graph</font>`<font style="color:rgb(27, 28, 29);"> 和 </font>`<font style="color:rgb(68, 71, 70);">ChatMessage</font>`<font style="color:rgb(27, 28, 29);"> 模型。</font>
+ `**<font style="color:rgb(68, 71, 70);">ChatMessage</font>**`<font style="color:rgb(27, 28, 29);"> 是本模块的核心资产：</font>
    - `<font style="color:rgb(68, 71, 70);">role: 'user'</font>`<font style="color:rgb(27, 28, 29);">: 存储 </font>`<font style="color:rgb(68, 71, 70);">prompt</font>`<font style="color:rgb(27, 28, 29);">。</font>
    - `<font style="color:rgb(68, 71, 70);">role: 'ai'</font>`<font style="color:rgb(27, 28, 29);">: 存储 </font>`<font style="color:rgb(68, 71, 70);">aiResponseText</font>`<font style="color:rgb(27, 28, 29);"> (即 AI 生成的 JSON 字符串)。</font>
+ `**<font style="color:rgb(68, 71, 70);">Graph.flowData</font>**`<font style="color:rgb(27, 28, 29);">: 始终存储最新的、由 </font>`<font style="color:rgb(68, 71, 70);">role: 'ai'</font>`<font style="color:rgb(27, 28, 29);"> 的 </font>`<font style="color:rgb(68, 71, 70);">content</font>`<font style="color:rgb(27, 28, 29);"> 解析而来的 JSON 对象。</font>

## <font style="color:rgb(27, 28, 29);">7. 初始生成 (空画布) 逻辑</font>
+ <font style="color:rgb(27, 28, 29);">当用户创建新图并发出第一条指令时：</font>
    - `<font style="color:rgb(68, 71, 70);">graph.flowData</font>`<font style="color:rgb(27, 28, 29);"> (即 </font>`<font style="color:rgb(68, 71, 70);">{{current_flow_data_placeholder}}</font>`<font style="color:rgb(27, 28, 29);">) 将是 </font>`<font style="color:rgb(68, 71, 70);">null</font>`<font style="color:rgb(27, 28, 29);"> 或 </font>`<font style="color:rgb(68, 71, 70);">{}</font>`<font style="color:rgb(27, 28, 29);">。</font>
    - <font style="color:rgb(27, 28, 29);">"超级提示词"中的规则 4. (布局) 会被触发。</font>
    - <font style="color:rgb(27, 28, 29);">AI 被明确指示</font>**<font style="color:rgb(27, 28, 29);">必须</font>**<font style="color:rgb(27, 28, 29);">生成一个全新的图，并</font>**<font style="color:rgb(27, 28, 29);">创建</font>**<font style="color:rgb(27, 28, 29);">所有 </font>`<font style="color:rgb(68, 71, 70);">position</font>`<font style="color:rgb(27, 28, 29);"> 坐标，实现 VSM 网格布局。</font>

