import React, { useMemo, useState } from 'react';
import { Graph } from '../api';

interface SidebarProps {
  graphs: Graph[];
  selectedGraphId: string | null;
  onSelectGraph: (id: string) => void;
  onCreateGraph: () => void;
  loading: boolean;
  style?: React.CSSProperties;
  onToggleVisibility: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  graphs,
  selectedGraphId,
  onSelectGraph,
  onCreateGraph,
  loading,
  style,
  onToggleVisibility,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredGraphs = useMemo(() => {
    if (!searchTerm.trim()) return graphs;
    const keyword = searchTerm.toLowerCase();
    return graphs.filter((graph) => graph.name.toLowerCase().includes(keyword));
  }, [graphs, searchTerm]);

  return (
    <div className="sidebar" style={style}>
      <div className="sidebar-header">
        <span className="brand-mark">FlowWeaver</span>
        <div className="sidebar-actions">
          <button
            onClick={onCreateGraph}
            disabled={loading}
            className="sidebar-action-button"
            aria-label="新建流程"
          >
            <span aria-hidden="true">↗</span>
          </button>
          <button
            onClick={onToggleVisibility}
            className="sidebar-action-button"
            aria-label="隐藏历史会话"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M12 4 6 10l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        </div>
      </div>

      <div className="sidebar-search">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="搜索历史会话"
        />
      </div>

      <p className="sidebar-section-label">历史会话</p>

      <div className="conversation-list">
        {filteredGraphs.length === 0 && (
          <p className="text-xs text-gray-400">没有匹配的会话，试试其他关键词。</p>
        )}
        {filteredGraphs.map((graph) => (
          <button
            key={graph.id}
            type="button"
            onClick={() => onSelectGraph(graph.id)}
            className={`conversation-card ${selectedGraphId === graph.id ? 'conversation-card-active' : ''}`}
          >
            <div>
              <p className="font-semibold truncate text-left">{graph.name}</p>
              <p className="text-xs text-left opacity-70">
                {new Date(graph.updatedAt).toLocaleString('zh-CN', {
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
