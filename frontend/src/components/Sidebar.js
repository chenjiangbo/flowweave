import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
export const Sidebar = ({ graphs, selectedGraphId, onSelectGraph, onCreateGraph, loading, style, onToggleVisibility, }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredGraphs = useMemo(() => {
        if (!searchTerm.trim())
            return graphs;
        const keyword = searchTerm.toLowerCase();
        return graphs.filter((graph) => graph.name.toLowerCase().includes(keyword));
    }, [graphs, searchTerm]);
    return (_jsxs("div", { className: "sidebar", style: style, children: [_jsxs("div", { className: "sidebar-header", children: [_jsx("span", { className: "brand-mark", children: "FlowWeaver" }), _jsxs("div", { className: "sidebar-actions", children: [_jsx("button", { onClick: onCreateGraph, disabled: loading, className: "sidebar-action-button", "aria-label": "\u65B0\u5EFA\u6D41\u7A0B", children: _jsx("span", { "aria-hidden": "true", children: "\u2197" }) }), _jsx("button", { onClick: onToggleVisibility, className: "sidebar-action-button", "aria-label": "\u9690\u85CF\u5386\u53F2\u4F1A\u8BDD", children: _jsx("svg", { viewBox: "0 0 20 20", "aria-hidden": "true", children: _jsx("path", { d: "M12 4 6 10l6 6", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }) }) })] })] }), _jsx("div", { className: "sidebar-search", children: _jsx("input", { type: "text", value: searchTerm, onChange: (event) => setSearchTerm(event.target.value), placeholder: "\u641C\u7D22\u5386\u53F2\u4F1A\u8BDD" }) }), _jsx("p", { className: "sidebar-section-label", children: "\u5386\u53F2\u4F1A\u8BDD" }), _jsxs("div", { className: "conversation-list", children: [filteredGraphs.length === 0 && (_jsx("p", { className: "text-xs text-gray-400", children: "\u6CA1\u6709\u5339\u914D\u7684\u4F1A\u8BDD\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u3002" })), filteredGraphs.map((graph) => (_jsx("button", { type: "button", onClick: () => onSelectGraph(graph.id), className: `conversation-card ${selectedGraphId === graph.id ? 'conversation-card-active' : ''}`, children: _jsxs("div", { children: [_jsx("p", { className: "font-semibold truncate text-left", children: graph.name }), _jsx("p", { className: "text-xs text-left opacity-70", children: new Date(graph.updatedAt).toLocaleString('zh-CN', {
                                        month: '2-digit',
                                        day: '2-digit',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    }) })] }) }, graph.id)))] })] }));
};
