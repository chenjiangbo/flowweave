## <font style="color:rgb(27, 28, 29);">产品需求文档 (PRD) V1.1 (草案)</font>
<font style="color:rgb(27, 28, 29);">文档状态: [草案]</font>

<font style="color:rgb(27, 28, 29);">创建日期: 2025-11-07</font>

<font style="color:rgb(27, 28, 29);">最后更新: 2025-11-08</font>

<font style="color:rgb(27, 28, 29);">负责人: [陈江波]</font>

<font style="color:rgb(27, 28, 29);">相关方: [陕再担业务梳理团队 (用户)]</font>

## <font style="color:rgb(27, 28, 29);">1. 项目概述</font>
### <font style="color:rgb(27, 28, 29);">1.1. 项目背景</font>
<font style="color:rgb(27, 28, 29);">在企业（如陕再担）进行核心业务流梳理时，业务分析师（BA）首先编写详细的文本文档，然后再手动将其绘制成流程图或价值流图（VSM）。这个从“文本”到“图形”的转换过程极度耗时、易出错，且不利于快速迭代。</font>

### <font style="color:rgb(27, 28, 29);">1.2. 问题陈述</font>
1. **<font style="color:rgb(27, 28, 29);">效率低下</font>**<font style="color:rgb(27, 28, 29);">: 手动绘图（如使用 Visio 或其他工具）消耗大量工时，尤其是复杂流程。</font>
2. **<font style="color:rgb(27, 28, 29);">信息丢失</font>**<font style="color:rgb(27, 28, 29);">: 从文本到图形的“翻译”过程可能导致信息遗漏或误解。</font>
3. **<font style="color:rgb(27, 28, 29);">维护困难</font>**<font style="color:rgb(27, 28, 29);">: 当业务文本更新时，图形需要从头开始重新绘制，维护成本高。</font>

### <font style="color:rgb(27, 28, 29);">1.3. 项目目标</font>
1. **<font style="color:rgb(27, 28, 29);">自动化 (AI 驱动)</font>**<font style="color:rgb(27, 28, 29);">: 将非结构化的业务描述文本一键转换为可视化的流程图/价值流图。</font>
2. **<font style="color:rgb(27, 28, 29);">智能化 (AI 交互)</font>**<font style="color:rgb(27, 28, 29);">: 允许用户通过</font>**<font style="color:rgb(27, 28, 29);">连续的自然语言对话</font>**<font style="color:rgb(27, 28, 29);">来迭代修改和完善图形。</font>
3. **<font style="color:rgb(27, 28, 29);">可编辑 (人工精修)</font>**<font style="color:rgb(27, 28, 29);">: 提供一个功能丰富的Web图形编辑器，允许用户进行 AI 无法覆盖的精细调整。</font>
4. <font style="color:rgb(27, 28, 29);">持久化: 保存用户的</font>

<font style="color:rgb(27, 28, 29);">工作成果和历史记录，支持跨会话访问。</font>

### <font style="color:rgb(27, 28, 29);">1.4. 目标用户</font>
+ **<font style="color:rgb(27, 28, 29);">核心用户</font>**<font style="color:rgb(27, 28, 29);">: 业务分析师、流程经理、项目经理（例如您负责陕再担的同事）。</font>
+ **<font style="color:rgb(27, 28, 29);">次要用户</font>**<font style="color:rgb(27, 28, 29);">: 产品经理、IT 开发者、企业架构师。</font>

## <font style="color:rgb(27, 28, 29);">2. 功能需求 (Functional Requirements)</font>
### <font style="color:rgb(27, 28, 29);">2.1. 模块一：AI 文本解析与交互引擎</font>
| **<font style="color:rgb(27, 28, 29);">需求 ID</font>** | **<font style="color:rgb(27, 28, 29);">功能点</font>** | **<font style="color:rgb(27, 28, 29);">优先级</font>** | **<font style="color:rgb(27, 28, 29);">详细描述</font>** |
| --- | --- | --- | --- |
| <font style="color:rgb(27, 28, 29);">FR-AI-01</font> | <font style="color:rgb(27, 28, 29);">聊天式输入</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">提供一个</font>**<font style="color:rgb(27, 28, 29);">聊天式界面</font>**<font style="color:rgb(27, 28, 29);">（而非简单文本框），供用户输入初始业务流程描述和后续的修改指令。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-02</font> | <font style="color:rgb(27, 28, 29);">一键生成</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">提供一个“生成”按钮。点击后，系统将初始提示词发送到后端 AI 引擎进行处理。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-03</font> | <font style="color:rgb(27, 28, 29);">LLM 解析</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">(后端) 系统调用 LLM API (如 Gemini)，使用预设的、高度优化的 Prompt，将输入的文本解析为标准化的 JSON 数据结构。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-04</font> | <font style="color:rgb(27, 28, 29);">结构化输出</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">AI 必须输出包含 </font>`<font style="color:rgb(68, 71, 70);">nodes</font>`<font style="color:rgb(27, 28, 29);"> (节点) 和 </font>`<font style="color:rgb(68, 71, 70);">edges</font>`<font style="color:rgb(27, 28, 29);"> (边) 的 JSON。</font>**<font style="color:rgb(27, 28, 29);">关键</font>**<font style="color:rgb(27, 28, 29);">: AI 需能理解“价值流图 (VSM)”的矩阵结构，输出能区分“阶段(Phases)”和“泳道(Swimlanes)”的结构化数据。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-05</font> | <font style="color:rgb(27, 28, 29);">语义映射</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">AI 应能根据上下文识别文本中的语义，并映射到节点类型。例如：“如果...则...”映射为 </font>`<font style="color:rgb(68, 71, 70);">decision</font>`<font style="color:rgb(27, 28, 29);"> (决策) 节点；“提交XX”、“审核XX”映射为 </font>`<font style="color:rgb(68, 71, 70);">process</font>`<font style="color:rgb(27, 28, 29);"> (流程) 节点。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-06</font> | <font style="color:rgb(27, 28, 29);">初始布局</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">AI 生成 JSON 后，系统 (前端或后端) 必须应用一个自动布局算法（针对 VSM 的“网格布局”逻辑），为每个节点分配初始的 </font>`<font style="color:rgb(68, 71, 70);">x</font>`<font style="color:rgb(27, 28, 29);">, </font>`<font style="color:rgb(68, 71, 70);">y</font>`<font style="color:rgb(27, 28, 29);"> 坐标，确保用户看到的是一个排版整齐的图。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-07</font> | <font style="color:rgb(27, 28, 29);">加载状态</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">在 AI 处理期间（点击“生成”或发送修改指令后），前端必须显示清晰的加载指示器。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-08</font> | **<font style="color:rgb(27, 28, 29);">对话式调整</font>** | **<font style="color:rgb(27, 28, 29);">P1</font>** | **<font style="color:rgb(27, 28, 29);">(新增)</font>**<font style="color:rgb(27, 28, 29);"> 用户在生成图后，可以在输入框中继续输入</font>**<font style="color:rgb(27, 28, 29);">后续提示词</font>**<font style="color:rgb(27, 28, 29);">（如：“将‘风险审核’节点背景色改为红色”，“在1.2和1.3之间增加一个‘合规复核’步骤”），AI 理解并更新图形。</font> |
| <font style="color:rgb(27, 28, 29);">FR-AI-09</font> | **<font style="color:rgb(27, 28, 29);">提示词历史显示</font>** | **<font style="color:rgb(27, 28, 29);">P1</font>** | **<font style="color:rgb(27, 28, 29);">(新增)</font>**<font style="color:rgb(27, 28, 29);"> 聊天界面必须显示用户与 AI 的交互历史（所有提示词）。</font> |


### <font style="color:rgb(27, 28, 29);">2.2. 模块二：流程图画布 (Canvas)</font>
| **<font style="color:rgb(27, 28, 29);">需求 ID</font>** | **<font style="color:rgb(27, 28, 29);">功能点</font>** | **<font style="color:rgb(27, 28, 29);">优先级</font>** | **<font style="color:rgb(27, 28, 29);">详细描述</font>** |
| --- | --- | --- | --- |
| <font style="color:rgb(27, 28, 29);">FR-CV-01</font> | <font style="color:rgb(27, 28, 29);">图形渲染</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">使用专业图表库 (如 React Flow)，根据 AI 生成或更新的 JSON 数据在画布上渲染所有节点和连线。</font> |
| <font style="color:rgb(27, 28, 29);">FR-CV-02</font> | <font style="color:rgb(27, 28, 29);">自定义节点</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | **<font style="color:rgb(27, 28, 29);">核心功能</font>**<font style="color:rgb(27, 28, 29);">。系统必须支持渲染“自定义节点”，以匹配 VSM 格式。至少包括：</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>`<font style="color:rgb(68, 71, 70);">PhaseHeaderNode</font>`<font style="color:rgb(27, 28, 29);"> (阶段标题)</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>`<font style="color:rgb(68, 71, 70);">SwimlaneHeaderNode</font>`<font style="color:rgb(27, 28, 29);"> (泳道标题)</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>`<font style="color:rgb(68, 71, 70);">CellNode</font>`<font style="color:rgb(27, 28, 29);"> (单元格节点)</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>`<font style="color:rgb(68, 71, 70);">MainTaskCellNode</font>`<font style="color:rgb(27, 28, 29);"> (核心任务单元格)</font> |
| <font style="color:rgb(27, 28, 29);">FR-CV-03</font> | <font style="color:rgb(27, 28, 29);">嵌套渲染</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | `<font style="color:rgb(68, 71, 70);">MainTaskCellNode</font>`<font style="color:rgb(27, 28, 29);"> (核心任务单元格) 必须支持渲染其</font>**<font style="color:rgb(27, 28, 29);">内部</font>**<font style="color:rgb(27, 28, 29);">的子流程（即“节点中的小流程图”）。</font> |
| <font style="color:rgb(27, 28, 29);">FR-CV-04</font> | <font style="color:rgb(27, 28, 29);">画布导航</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">用户必须能通过鼠标进行平移（拖拽画布）和缩放（滚轮）。</font> |
| <font style="color:rgb(27, 28, 29);">FR-CV-05</font> | <font style="color:rgb(27, 28, 29);">性能</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">即使有 200+ 节点，画布的缩放、平移和拖拽操作也应保持流畅。</font> |


### <font style="color:rgb(27, 28, 29);">2.3. 模块三：图形编辑功能 (Editor)</font>
<font style="color:rgb(27, 28, 29);">(用于 AI 无法满足或用户希望“手动精修”的场景)</font>

| **<font style="color:rgb(27, 28, 29);">需求 ID</font>** | **<font style="color:rgb(27, 28, 29);">功能点</font>** | **<font style="color:rgb(27, 28, 29);">优先级</font>** | **<font style="color:rgb(27, 28, 29);">详细描述</font>** |
| --- | --- | --- | --- |
| <font style="color:rgb(27, 28, 29);">FR-ED-01</font> | <font style="color:rgb(27, 28, 29);">元素选择</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">- 单击：选中单个节点或连线。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 框选：支持通过拖拽矩形框选中多个元素。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-02</font> | <font style="color:rgb(27, 28, 29);">拖拽移动</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">选中的节点或节点组可以被鼠标拖拽到画布的任意位置。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-03</font> | <font style="color:rgb(27, 28, 29);">文本编辑</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | **<font style="color:rgb(27, 28, 29);">双击</font>**<font style="color:rgb(27, 28, 29);"> 任意节点或连线的标签，应能立即进入“就地编辑” (in-place editing) 模式，修改文本内容。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-04</font> | <font style="color:rgb(27, 28, 29);">属性面板</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">- 提供一个“属性”侧边栏。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 选中节点时，面板显示：文字内容、背景色、边框色、形状等。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 选中连线时，面板显示：标签文字、线条颜色、线条样式等。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-05</font> | <font style="color:rgb(27, 28, 29);">添加/删除</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">删除</font>**<font style="color:rgb(27, 28, 29);">: 选中元素后按 </font>`<font style="color:rgb(68, 71, 70);">Delete</font>`<font style="color:rgb(27, 28, 29);"> 键可删除。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">添加</font>**<font style="color:rgb(27, 28, 29);">: 提供一个可拖拽的“节点面板”，允许用户将新节点拖入画布。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-06</font> | <font style="color:rgb(27, 28, 29);">连线操作</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">添加</font>**<font style="color:rgb(27, 28, 29);">: 鼠标悬停节点时显示“连接锚点”，从锚点拖拽到另一个节点锚点可创建连线。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">重连</font>**<font style="color:rgb(27, 28, 29);">: 支持拖拽已有连线的端点，将其连接到其他节点。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-07</font> | <font style="color:rgb(27, 28, 29);">撤销/重做</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">必须支持 </font>`<font style="color:rgb(68, 71, 70);">Ctrl+Z</font>`<font style="color:rgb(27, 28, 29);"> (撤销) 和 </font>`<font style="color:rgb(68, 71, 70);">Ctrl+Y</font>`<font style="color:rgb(27, 28, 29);"> (重做) 快捷键，以回退和重放</font>_<font style="color:rgb(27, 28, 29);">手动</font>_<font style="color:rgb(27, 28, 29);">编辑操作。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-08</font> | <font style="color:rgb(27, 28, 29);">对齐与分布</font> | **<font style="color:rgb(27, 28, 29);">P2</font>** | <font style="color:rgb(27, 28, 29);">(高级排版) 当选中多个节点时，提供工具栏按钮，用于对齐和分布。</font> |
| <font style="color:rgb(27, 28, 29);">FR-ED-09</font> | <font style="color:rgb(27, 28, 29);">智能辅助线</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">拖拽节点时，应出现“智能辅助线”，帮助用户将其与其他节点对齐。</font> |


### <font style="color:rgb(27, 28, 29);">2.4. 模块四：数据管理与导出</font>
| **<font style="color:rgb(27, 28, 29);">需求 ID</font>** | **<font style="color:rgb(27, 28, 29);">功能点</font>** | **<font style="color:rgb(27, 28, 29);">优先级</font>** | **<font style="color:rgb(27, 28, 29);">详细描述</font>** |
| --- | --- | --- | --- |
| <font style="color:rgb(27, 28, 29);">FR-DM-00</font> | **<font style="color:rgb(27, 28, 29);">用户认证</font>** | **<font style="color:rgb(27, 28, 29);">P0</font>** | **<font style="color:rgb(27, 28, 29);">(新增)</font>**<font style="color:rgb(27, 28, 29);"> 必须提供基础的用户注册和登录功能。所有数据（图、历史）都与用户账户关联，以实现跨会话持久化。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-01</font> | <font style="color:rgb(27, 28, 29);">保存 (图形)</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">- 用户可点击“保存”按钮。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 系统将当前画布的</font>_<font style="color:rgb(27, 28, 29);">图形数据</font>_<font style="color:rgb(27, 28, 29);">（JSON）保存到</font>**<font style="color:rgb(27, 28, 29);">当前用户</font>**<font style="color:rgb(27, 28, 29);">的数据库中。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-02</font> | <font style="color:rgb(27, 28, 29);">加载</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">- 提供一个“我的项目”列表页，展示</font>**<font style="color:rgb(27, 28, 29);">当前用户</font>**<font style="color:rgb(27, 28, 29);">所有已保存的流程图。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 点击可加载并重新打开，恢复到上次保存的状态。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-03</font> | <font style="color:rgb(27, 28, 29);">导出为图片</font> | **<font style="color:rgb(27, 28, 29);">P0</font>** | <font style="color:rgb(27, 28, 29);">提供“导出”功能，至少支持 </font>`<font style="color:rgb(68, 71, 70);">PNG</font>`<font style="color:rgb(27, 28, 29);"> 和 </font>`<font style="color:rgb(68, 71, 70);">SVG</font>`<font style="color:rgb(27, 28, 29);"> 格式。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-04</font> | <font style="color:rgb(27, 28, 29);">另存为</font> | **<font style="color:rgb(27, 28, 29);">P1</font>** | <font style="color:rgb(27, 28, 29);">允许用户将当前打开的图“另存为”一个新项目。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-05</font> | <font style="color:rgb(27, 28, 29);">版本控制</font> | **<font style="color:rgb(27, 28, 29);">P2</font>** | <font style="color:rgb(27, 28, 29);">(未来) 每次保存时，系统自动创建一个新的版本快照，允许用户比较和回滚到历史版本。</font> |
| <font style="color:rgb(27, 28, 29);">FR-DM-06</font> | **<font style="color:rgb(27, 28, 29);">提示词历史保存</font>** | **<font style="color:rgb(27, 28, 29);">P0</font>** | **<font style="color:rgb(27, 28, 29);">(新增)</font>**<font style="color:rgb(27, 28, 29);"> 系统必须自动保存与特定流程图关联的</font>**<font style="color:rgb(27, 28, 29);">所有 AI 交互历史</font>**<font style="color:rgb(27, 28, 29);">（用户提示词），并与 </font>`<font style="color:rgb(68, 71, 70);">FR-DM-02</font>`<font style="color:rgb(27, 28, 29);"> 一同加载，以便用户继续上次的对话。</font> |


## <font style="color:rgb(27, 28, 29);">3. 非功能需求 (Non-Functional Requirements)</font>
| **<font style="color:rgb(27, 28, 29);">类别</font>** | **<font style="color:rgb(27, 28, 29);">需求描述</font>** |
| --- | --- |
| **<font style="color:rgb(27, 28, 29);">技术栈</font>** | <font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">前端</font>**<font style="color:rgb(27, 28, 29);">: React (使用 React Flow 作为核心画布库)。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">后端</font>**<font style="color:rgb(27, 28, 29);">: [TBD, 建议 Node.js 或 Python] (用于提供 API、调用 LLM、连接数据库、处理用户认证)。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">数据库</font>**<font style="color:rgb(27, 28, 29);">: [TBD, 建议 PostgreSQL 或 MongoDB] (用于存储项目数据、用户、对话历史)。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">AI 模型</font>**<font style="color:rgb(27, 28, 29);">: Gemini API (或可配置的其他 LLM)。</font> |
| **<font style="color:rgb(27, 28, 29);">性能</font>** | <font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">AI 响应</font>**<font style="color:rgb(27, 28, 29);">: 从点击“生成”或发送指令到画布更新，应在 10 秒内完成。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- </font>**<font style="color:rgb(27, 28, 29);">画布交互</font>**<font style="color:rgb(27, 28, 29);">: 拖拽、缩放等操作必须实时响应，无明显卡顿。</font> |
| **<font style="color:rgb(27, 28, 29);">易用性</font>** | <font style="color:rgb(27, 28, 29);">- 界面必须简洁直观，核心功能（对话、编辑）一目了然。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 无需培训，业务分析师即可上手使用。</font> |
| **<font style="color:rgb(27, 28, 29);">安全</font>** | <font style="color:rgb(27, 28, 29);">- LLM API Key 必须存储在后端。</font><br/><font style="color:rgb(27, 28, 29);">   </font><br/><font style="color:rgb(27, 28, 29);">- 实现用户认证，确保项目数据隔离。</font> |
| **<font style="color:rgb(27, 28, 29);">兼容性</font>** | <font style="color:rgb(27, 28, 29);">优先支持主流现代浏览器（Chrome, Firefox, Edge, Safari）。</font> |


## <font style="color:rgb(27, 28, 29);">4. 最小可行产品 (MVP) 范围</font>
<font style="color:rgb(27, 28, 29);">为了快速验证核心价值，V1 (MVP) 版本应包含以下最小功能集：</font>

1. **<font style="color:rgb(27, 28, 29);">AI 与交互</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-01</font>`<font style="color:rgb(27, 28, 29);"> (聊天式输入)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-02</font>`<font style="color:rgb(27, 28, 29);"> (一键生成)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-03</font>`<font style="color:rgb(27, 28, 29);"> (LLM 解析)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-04</font>`<font style="color:rgb(27, 28, 29);"> (VSM 结构化 JSON)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-06</font>`<font style="color:rgb(27, 28, 29);"> (初始布局)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-AI-08</font>`<font style="color:rgb(27, 28, 29);"> (对话式调整) - </font>_<font style="color:rgb(27, 28, 29);">核心</font>_
2. **<font style="color:rgb(27, 28, 29);">画布核心</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - `<font style="color:rgb(68, 71, 70);">FR-CV-01</font>`<font style="color:rgb(27, 28, 29);"> (渲染)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-CV-02</font>`<font style="color:rgb(27, 28, 29);"> (自定义节点 - VSM)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-CV-04</font>`<font style="color:rgb(27, 28, 29);"> (画布导航)</font>
3. **<font style="color:rgb(27, 28, 29);">编辑核心 (精简)</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - `<font style="color:rgb(68, 71, 70);">FR-ED-02</font>`<font style="color:rgb(27, 28, 29);"> (拖拽移动)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-ED-03</font>`<font style="color:rgb(27, 28, 29);"> (双击改文本)</font>
4. **<font style="color:rgb(27, 28, 29);">数据核心</font>**<font style="color:rgb(27, 28, 29);">:</font>
    - `<font style="color:rgb(68, 71, 70);">FR-DM-00</font>`<font style="color:rgb(27, 28, 29);"> (用户认证) - </font>_<font style="color:rgb(27, 28, 29);">必需</font>_
    - `<font style="color:rgb(68, 71, 70);">FR-DM-01</font>`<font style="color:rgb(27, 28, 29);"> (保存图形)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-DM-02</font>`<font style="color:rgb(27, 28, 29);"> (加载图形)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-DM-03</font>`<font style="color:rgb(27, 28, 29);"> (导出为 PNG)</font>
    - `<font style="color:rgb(68, 71, 70);">FR-DM-06</font>`<font style="color:rgb(27, 28, 29);"> (保存/加载提示词历史) - </font>_<font style="color:rgb(27, 28, 29);">核心</font>_

