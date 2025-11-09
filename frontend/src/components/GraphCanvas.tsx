import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, MiniMap, type Edge, type Node } from 'reactflow';
import 'reactflow/dist/style.css';

export interface GraphCanvasProps {
  nodes: Node[];
  edges: Edge[];
  viewMode: 'canvas' | 'code';
  onViewModeChange: (mode: 'canvas' | 'code') => void;
  loading: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  nodes,
  edges,
  viewMode,
  onViewModeChange,
  loading,
  theme,
  onToggleTheme,
  isFullScreen,
  onToggleFullScreen,
}) => {
  const hasNodes = nodes.length > 0;
  const serialized = useMemo(() => JSON.stringify({ nodes, edges }, null, 2), [nodes, edges]);
  const isDark = theme === 'dark';

  return (
    <div className="workspace">
      <div className="canvas-toolbar">
        <div className="toolbar-group">
          {['canvas', 'code'].map((mode) => (
            <button
              key={mode}
              type="button"
              title={mode === 'canvas' ? '画布视图' : '代码视图'}
              onClick={() => onViewModeChange(mode as 'canvas' | 'code')}
              className={`toolbar-button ${viewMode === mode ? 'toolbar-button-active' : ''}`}
            >
              {mode === 'canvas' ? (
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <rect x="2" y="2" width="16" height="16" rx="3" stroke="currentColor" fill="none" />
                  <path d="M2 7h16M7 2v16" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M7 6 3 10l4 4M13 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
        <div className="toolbar-group">
          <button
            type="button"
            title="切换主题"
            onClick={onToggleTheme}
            className="toolbar-button"
          >
            {isDark ? (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M11.5 2a7 7 0 1 0 6.5 9.5 5.5 5.5 0 0 1-6.5-9.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M4.2 15.8l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <button
            type="button"
            title={isFullScreen ? '退出全屏' : '全屏画布'}
            onClick={onToggleFullScreen}
            className={`toolbar-button ${isFullScreen ? 'toolbar-button-active' : ''}`}
          >
            {isFullScreen ? (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M8 3H3v5M12 3h5v5M12 17h5v-5M8 17H3v-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M7 2H2v5M18 7V2h-5M13 18h5v-5M2 13v5h5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="canvas-body">
        {viewMode === 'code' ? (
          <pre className="code-preview">
            {serialized}
          </pre>
        ) : hasNodes ? (
          <div className="canvas-wrapper">
            <ReactFlow nodes={nodes} edges={edges} fitView>
              <Background />
              <MiniMap pannable />
              <Controls />
            </ReactFlow>
            {loading && <div className="canvas-loading">同步中...</div>}
          </div>
        ) : (
          <div className="canvas-empty">
            <p>暂无节点，请在中间面板输入提示词来生成流程。</p>
          </div>
        )}
      </div>
    </div>
  );
};
