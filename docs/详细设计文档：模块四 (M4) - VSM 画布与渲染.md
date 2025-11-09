<font style="color:rgb(27, 28, 29);">版本: 1.0</font>

<font style="color:rgb(27, 28, 29);">日期: 2025-11-08</font>

<font style="color:rgb(27, 28, 29);">负责人: 陈江波</font>

## <font style="color:rgb(27, 28, 29);">1. 模块概述</font>
<font style="color:rgb(27, 28, 29);">本模块负责将 M2 (后端 API) 提供的 </font>`<font style="color:rgb(68, 71, 70);">flowData</font>`<font style="color:rgb(27, 28, 29);"> (JSON) 翻译成用户在浏览器中看到的、可交互的 VSM 流程图。</font>

<font style="color:rgb(27, 28, 29);">本模块的核心技术是 </font>**<font style="color:rgb(27, 28, 29);">React Flow</font>**<font style="color:rgb(27, 28, 29);">。我们将通过其“自定义节点”功能，完美复刻您提供的 VSM 价值流图（</font>`<font style="color:rgb(68, 71, 70);">9a3afb2483fa455d81e6e0d57e3c2b67.jpg</font>`<font style="color:rgb(27, 28, 29);">）的视觉样式。</font>

## <font style="color:rgb(27, 28, 29);">2. 状态管理 (Zustand)</font>
<font style="color:rgb(27, 28, 29);">我们将创建一个专用的 </font>`<font style="color:rgb(68, 71, 70);">CanvasStore</font>`<font style="color:rgb(27, 28, 29);"> (Zustand Store) 来管理画布的所有状态。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/stores/canvasStore.ts</font>`

```plain
import create from 'zustand';
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';
import { api } from '../utils/api'; // 假设的 API 客户端

// M4 的核心："契约"
// 这是我们为自定义节点定义的 data 结构
// ---------------------------------------------
// 阶段标题 (如 "1. 银行管理")
export interface PhaseHeaderData {
  phaseNumber: string;
  label: string;
}

// 泳道标题 (如 "主要任务")
export interface SwimlaneHeaderData {
  label: string;
}

// 输入/输出单元格 (如 "获取客户资料")
export interface InputOutputCellData {
  items: string[]; // 允许多行文本
}

// 核心任务步骤 (如 "1.1 与银行...")
export interface TaskStep {
  id: string; // 如 "1.1"
  department: string; // 如 "业务二部"
  title: string; // 如 "与银行..."
}

// 核心任务单元格 (包含多个步骤)
export interface MainTaskCellData {
  steps: TaskStep[];
}
// ---------------------------------------------

// Store 的状态
interface CanvasState {
  nodes: Node[];
  edges: Edge[];
  isLoading: boolean;
  selectedNodeId: string | null; // (用于 M5 属性面板)
  
  // --- Actions ---
  
  // 1. 从 API 加载图 (M2 接口)
  loadGraph: (graphId: string) => Promise<void>;
  
  // 2. React Flow 控制器
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  
  // 3. (用于 M5 属性面板)
  setSelectedNode: (nodeId: string | null) => void;
  updateNodeData: (nodeId: string, data: any) => void;
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  nodes: [],
  edges: [],
  isLoading: false,
  selectedNodeId: null,

  // 1. 加载图
  loadGraph: async (graphId) => {
    set({ isLoading: true });
    try {
      // 调用 M2 定义的 API
      const response = await api.get(`/api/graphs/${graphId}`);
      const graphData = response.data;
      
      // 将 M2 的 flowData 设置到状态中
      if (graphData.flowData) {
        set({
          nodes: graphData.flowData.nodes || [],
          edges: graphData.flowData.edges || [],
        });
      }
      // (M3) 加载聊天记录到另一个 store (ChatStore)
      // ...
      
    } catch (error) {
      console.error("加载图形失败:", error);
      // TODO: 显示错误通知
    } finally {
      set({ isLoading: false });
    }
  },

  // 2. React Flow 控制器
  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  // 3. (用于 M5)
  setSelectedNode: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },
  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
  },
}));
```

## <font style="color:rgb(27, 28, 29);">3. 自定义节点设计 (React Components)</font>
<font style="color:rgb(27, 28, 29);">这是 M4 的</font>**<font style="color:rgb(27, 28, 29);">绝对核心</font>**<font style="color:rgb(27, 28, 29);">。我们定义 React Flow 将渲染的组件。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/components/canvas/nodeTypes.ts</font>`

```plain
// 1. 注册所有自定义节点
export const nodeTypes = {
  // 匹配 VSM 顶部的标题 ("1. 银行管理")
  phaseHeader: PhaseHeaderNode,
  
  // 匹配 VSM 左侧的标题 ("输入", "主要任务")
  swimlaneHeader: SwimlaneHeaderNode,
  
  // 匹配“输入”泳道中的单元格
  inputCell: InputOutputCellNode,
  
  // 匹配“输出成果”泳道中的单元格
  outputCell: InputOutputCellNode, // 复用同一个组件
  
  // 匹配“主要任务”泳道中的大单元格
  mainTaskCell: MainTaskCellNode,
};
```

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/components/canvas/nodes/PhaseHeaderNode.tsx</font>`

+ **<font style="color:rgb(27, 28, 29);">契约 (Props):</font>**`<font style="color:rgb(68, 71, 70);">data: PhaseHeaderData</font>`<font style="color:rgb(27, 28, 29);"> (</font>`<font style="color:rgb(68, 71, 70);">{ phaseNumber: string, label: string }</font>`<font style="color:rgb(27, 28, 29);">)</font>
+ **<font style="color:rgb(27, 28, 29);">渲染逻辑:</font>**
    - <font style="color:rgb(27, 28, 29);">使用 CSS Clip Path 或内联 SVG 来创建您图片中的“箭头”形状。</font>
    - <font style="color:rgb(27, 28, 29);">显示 </font>`<font style="color:rgb(68, 71, 70);">phaseNumber</font>`<font style="color:rgb(27, 28, 29);"> 和 </font>`<font style="color:rgb(68, 71, 70);">label</font>`<font style="color:rgb(27, 28, 29);">。</font>
    - <font style="color:rgb(27, 28, 29);">包含一个 </font>`<font style="color:rgb(68, 71, 70);">Source</font>`<font style="color:rgb(27, 28, 29);"> 类型的 </font>`<font style="color:rgb(68, 71, 70);">Handle</font>`<font style="color:rgb(27, 28, 29);"> (连接点)，用于连接到 VSM 列。</font>
+ **<font style="color:rgb(27, 28, 29);">AI (M3) 的任务:</font>**<font style="color:rgb(27, 28, 29);"> 生成 </font>`<font style="color:rgb(68, 71, 70);">type: 'phaseHeader'</font>`<font style="color:rgb(27, 28, 29);"> 的节点，并提供正确的 </font>`<font style="color:rgb(68, 71, 70);">phaseNumber</font>`<font style="color:rgb(27, 28, 29);"> 和 </font>`<font style="color:rgb(68, 71, 70);">label</font>`<font style="color:rgb(27, 28, 29);">。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/components/canvas/nodes/SwimlaneHeaderNode.tsx</font>`

+ **<font style="color:rgb(27, 28, 29);">契约 (Props):</font>**`<font style="color:rgb(68, 71, 70);">data: SwimlaneHeaderData</font>`<font style="color:rgb(27, 28, 29);"> (</font>`<font style="color:rgb(68, 71, 70);">{ label: string }</font>`<font style="color:rgb(27, 28, 29);">)</font>
+ **<font style="color:rgb(27, 28, 29);">渲染逻辑:</font>**
    - <font style="color:rgb(27, 28, 29);">一个高、窄的 </font>`<font style="color:rgb(68, 71, 70);">div</font>`<font style="color:rgb(27, 28, 29);"> (使用 Tailwind CSS)。</font>
    - <font style="color:rgb(27, 28, 29);">使用 </font>`<font style="color:rgb(68, 71, 70);">writing-mode: vertical-rl</font>`<font style="color:rgb(27, 28, 29);"> 或 CSS transform 来垂直显示 </font>`<font style="color:rgb(68, 71, 70);">label</font>`<font style="color:rgb(27, 28, 29);"> (如 "主要任务")。</font>
    - **<font style="color:rgb(27, 28, 29);">不可拖拽</font>**<font style="color:rgb(27, 28, 29);"> (Draggable=false), </font>**<font style="color:rgb(27, 28, 29);">不可选中</font>**<font style="color:rgb(27, 28, 29);"> (Selectable=false)。</font>
+ **<font style="color:rgb(27, 28, 29);">AI (M3) 的任务:</font>**<font style="color:rgb(27, 28, 29);"> 生成 </font>`<font style="color:rgb(68, 71, 70);">type: 'swimlaneHeader'</font>`<font style="color:rgb(27, 28, 29);"> 的节点，并提供 </font>`<font style="color:rgb(68, 71, 70);">label</font>`<font style="color:rgb(27, 28, 29);">。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/components/canvas/nodes/InputOutputCellNode.tsx</font>`

+ **<font style="color:rgb(27, 28, 29);">契约 (Props):</font>**`<font style="color:rgb(68, 71, 70);">data: InputOutputCellData</font>`<font style="color:rgb(27, 28, 29);"> (</font>`<font style="color:rgb(68, 71, 70);">{ items: string[] }</font>`<font style="color:rgb(27, 28, 29);">)</font>
+ **<font style="color:rgb(27, 28, 29);">渲染逻辑:</font>**
    - <font style="color:rgb(27, 28, 29);">一个浅灰色的 </font>`<font style="color:rgb(68, 71, 70);">div</font>`<font style="color:rgb(27, 28, 29);"> 容器。</font>
    - <font style="color:rgb(27, 28, 29);">内部使用 </font>`<font style="color:rgb(68, 71, 70);">.map()</font>`<font style="color:rgb(27, 28, 29);"> 遍历 </font>`<font style="color:rgb(68, 71, 70);">items</font>`<font style="color:rgb(27, 28, 29);"> 数组。</font>
    - <font style="color:rgb(27, 28, 29);">将每个 </font>`<font style="color:rgb(68, 71, 70);">item</font>`<font style="color:rgb(27, 28, 29);"> 渲染为一个单独的文本行或小框。</font>
+ **<font style="color:rgb(27, 28, 29);">AI (M3) 的任务:</font>**<font style="color:rgb(27, 28, 29);"> 生成 </font>`<font style="color:rgb(68, 71, 70);">type: 'inputCell'</font>`<font style="color:rgb(27, 28, 29);"> 或 </font>`<font style="color:rgb(68, 71, 70);">type: 'outputCell'</font>`<font style="color:rgb(27, 28, 29);"> 的节点，并提供 </font>`<font style="color:rgb(68, 71, 70);">items</font>`<font style="color:rgb(27, 28, 29);"> 数组。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/components/canvas/nodes/MainTaskCellNode.tsx</font>`

+ **<font style="color:rgb(27, 28, 29);">契约 (Props):</font>**`<font style="color:rgb(68, 71, 70);">data: MainTaskCellData</font>`<font style="color:rgb(27, 28, 29);"> (</font>`<font style="color:rgb(68, 71, 70);">{ steps: TaskStep[] }</font>`<font style="color:rgb(27, 28, 29);">)</font>
+ **<font style="color:rgb(27, 28, 29);">渲染逻辑:</font>**
    - <font style="color:rgb(27, 28, 29);">这是最复杂的节点。一个大的浅灰色 </font>`<font style="color:rgb(68, 71, 70);">div</font>`<font style="color:rgb(27, 28, 29);"> 容器。</font>
    - <font style="color:rgb(27, 28, 29);">内部遍历 </font>`<font style="color:rgb(68, 71, 70);">data.steps</font>`<font style="color:rgb(27, 28, 29);"> 数组。</font>
    - **<font style="color:rgb(27, 28, 29);">为每个 </font>**`**<font style="color:rgb(68, 71, 70);">step</font>**`**<font style="color:rgb(27, 28, 29);"> 渲染一个“子组件”</font>**<font style="color:rgb(27, 28, 29);">，该子组件包含：</font>
        * `<font style="color:rgb(68, 71, 70);">step.id</font>`<font style="color:rgb(27, 28, 29);"> (如 "1.1")</font>
        * `<font style="color:rgb(68, 71, 70);">step.department</font>`<font style="color:rgb(27, 28, 29);"> (如 "业务二部")</font>
        * `<font style="color:rgb(68, 71, 70);">step.title</font>`<font style="color:rgb(27, 28, 29);"> (如 "与银行...")</font>
    - <font style="color:rgb(27, 28, 29);">在每个“子组件”之间渲染一个小的向下箭头 </font>`<font style="color:rgb(68, 71, 70);">↓</font>`<font style="color:rgb(27, 28, 29);"> (通过 CSS </font>`<font style="color:rgb(68, 71, 70);">::after</font>`<font style="color:rgb(27, 28, 29);"> 伪元素)。</font>
+ **<font style="color:rgb(27, 28, 29);">AI (M3) 的任务:</font>**<font style="color:rgb(27, 28, 29);"> 生成 </font>`<font style="color:rgb(68, 71, 70);">type: 'mainTaskCell'</font>`<font style="color:rgb(27, 28, 29);"> 的节点，并提供一个完整的、结构正确的 </font>`<font style="color:rgb(68, 71, 70);">steps</font>`<font style="color:rgb(27, 28, 29);"> 数组。</font>

## <font style="color:rgb(27, 28, 29);">4. 核心画布组件 (</font>`<font style="color:rgb(68, 71, 70);">Canvas.tsx</font>`<font style="color:rgb(27, 28, 29);">)</font>
<font style="color:rgb(27, 28, 29);">这是将所有部分组合在一起的容器。</font>

**<font style="color:rgb(27, 28, 29);">文件:</font>**`<font style="color:rgb(68, 71, 70);">frontend/src/pages/Editor.tsx</font>`<font style="color:rgb(27, 28, 29);"> (或 </font>`<font style="color:rgb(68, 71, 70);">frontend/src/components/Canvas.tsx</font>`<font style="color:rgb(27, 28, 29);">)</font>

```plain
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

import { useCanvasStore } from '../stores/canvasStore';
import { nodeTypes } from '../components/canvas/nodeTypes';

export function Canvas() {
  const { graphId } = useParams(); // 从 URL 获取图的 ID
  
  // 从 Zustand store 中获取所有状态和 action
  const {
    nodes,
    edges,
    isLoading,
    loadGraph,
    onNodesChange,
    onEdgesChange,
    setSelectedNode,
  } = useCanvasStore();

  // 1. 加载数据
  useEffect(() => {
    if (graphId) {
      loadGraph(graphId);
    }
  }, [graphId, loadGraph]);

  // 2. 渲染
  if (isLoading) {
    return <div>正在加载画布...</div>;
  }

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        
        // 关键: 注册我们所有的自定义 VSM 节点
        nodeTypes={nodeTypes}
        
        // (用于 M5)
        onNodeClick={(_, node) => setSelectedNode(node.id)}
        onPaneClick={() => setSelectedNode(null)}
        
        fitView // 自动缩放
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
```

