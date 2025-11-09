import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import { api } from './api';
import { GraphCanvas } from './components/GraphCanvas';
import { Sidebar } from './components/Sidebar';
import { ControlPanel } from './components/ControlPanel';
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
function App() {
    const [prompt, setPrompt] = useState('');
    const [graphs, setGraphs] = useState([]);
    const [selectedGraphId, setSelectedGraphId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [conversations, setConversations] = useState({});
    const [viewMode, setViewMode] = useState('canvas');
    const [theme, setTheme] = useState('dark');
    const [columnWidths, setColumnWidths] = useState({ sidebar: 240, control: 300 });
    const [canvasExpanded, setCanvasExpanded] = useState(false);
    const [sidebarHidden, setSidebarHidden] = useState(false);
    const defaultGraphName = () => `会话 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    const currentMessages = useMemo(() => {
        if (!selectedGraphId)
            return [];
        return conversations[selectedGraphId] ?? [];
    }, [conversations, selectedGraphId]);
    const createMessage = useCallback((role, content) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        return { id, role, content, timestamp: new Date().toISOString() };
    }, []);
    const appendMessage = useCallback((graphId, message) => {
        setConversations((prev) => ({
            ...prev,
            [graphId]: [...(prev[graphId] ?? []), message],
        }));
    }, []);
    const loadGraphs = useCallback(async (ensureAtLeastOne = false) => {
        try {
            setLoading(true);
            setError(null);
            let data = await api.listGraphs();
            if (data.length === 0 && ensureAtLeastOne) {
                const created = await api.createGraph(defaultGraphName());
                data = [created];
            }
            data = data.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
            setGraphs(data);
            setSelectedGraphId((prev) => {
                if (prev && data.some((graph) => graph.id === prev)) {
                    return prev;
                }
                return data[0]?.id ?? null;
            });
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => {
        loadGraphs(true);
    }, [loadGraphs]);
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);
    const handleCreateGraph = async () => {
        try {
            setLoading(true);
            const created = await api.createGraph(defaultGraphName());
            setGraphs((prev) => [created, ...prev]);
            setSelectedGraphId(created.id);
            setConversations((prev) => ({ ...prev, [created.id]: [] }));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    };
    const handleGenerate = async () => {
        if (!selectedGraphId)
            return;
        const trimmedPrompt = prompt.trim();
        if (!trimmedPrompt)
            return;
        appendMessage(selectedGraphId, createMessage('user', trimmedPrompt));
        setPrompt('');
        try {
            setLoading(true);
            setError(null);
            const newFlowData = await api.chat(trimmedPrompt, selectedGraphId);
            setGraphs((prev) => prev.map((graph) => graph.id === selectedGraphId
                ? { ...graph, flowData: newFlowData, updatedAt: new Date().toISOString() }
                : graph));
            const nodesCount = Array.isArray(newFlowData?.nodes)
                ? (newFlowData.nodes?.length ?? 0)
                : 0;
            const edgesCount = Array.isArray(newFlowData?.edges)
                ? (newFlowData.edges?.length ?? 0)
                : 0;
            const summary = nodesCount + edgesCount > 0
                ? `已生成 ${nodesCount} 个节点、${edgesCount} 条连线，画布已同步更新。`
                : '已完成本次生成，但没有返回可视节点。请检查提示语或稍后再试。';
            appendMessage(selectedGraphId, createMessage('assistant', summary));
        }
        catch (err) {
            const message = err.message;
            setError(message);
            appendMessage(selectedGraphId, createMessage('system', message));
        }
        finally {
            setLoading(false);
        }
    };
    const currentGraph = useMemo(() => graphs.find((graph) => graph.id === selectedGraphId), [graphs, selectedGraphId]);
    const nodes = useMemo(() => currentGraph?.flowData?.nodes ?? [], [currentGraph]);
    const edges = useMemo(() => currentGraph?.flowData?.edges ?? [], [currentGraph]);
    const handleResizeStart = useCallback((panel) => (event) => {
        event.preventDefault();
        const startX = event.clientX;
        const startSidebar = columnWidths.sidebar;
        const startControl = columnWidths.control;
        const onMouseMove = (moveEvent) => {
            const delta = moveEvent.clientX - startX;
            setColumnWidths((prev) => {
                if (panel === 'sidebar') {
                    const nextSidebar = clamp(startSidebar + delta, 200, 360);
                    return { ...prev, sidebar: nextSidebar };
                }
                const nextControl = clamp(startControl + delta, 240, 500);
                return { ...prev, control: nextControl };
            });
        };
        const stop = () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', stop);
        };
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', stop);
    }, [columnWidths]);
    const handleResizerKeyDown = useCallback((panel) => (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
            return;
        event.preventDefault();
        const delta = event.key === 'ArrowLeft' ? -15 : 15;
        setColumnWidths((prev) => {
            if (panel === 'sidebar') {
                const nextSidebar = clamp(prev.sidebar + delta, 200, 360);
                return { ...prev, sidebar: nextSidebar };
            }
            const nextControl = clamp(prev.control + delta, 240, 500);
            return { ...prev, control: nextControl };
        });
    }, []);
    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, []);
    const toggleCanvasFull = useCallback(() => {
        setCanvasExpanded((prev) => !prev);
    }, []);
    return (_jsxs("div", { className: `app-grid ${canvasExpanded ? 'canvas-expanded' : ''}`, children: [!canvasExpanded && (_jsxs(_Fragment, { children: [!sidebarHidden ? (_jsxs(_Fragment, { children: [_jsx(Sidebar, { graphs: graphs, selectedGraphId: selectedGraphId, onSelectGraph: setSelectedGraphId, onCreateGraph: handleCreateGraph, loading: loading, style: { width: columnWidths.sidebar }, onToggleVisibility: () => setSidebarHidden(true) }), _jsx("div", { className: "column-resizer", role: "separator", "aria-orientation": "vertical", "aria-label": "\u8C03\u6574\u5386\u53F2\u4F1A\u8BDD\u5217\u5BBD", tabIndex: 0, onKeyDown: handleResizerKeyDown('sidebar'), onMouseDown: handleResizeStart('sidebar') })] })) : (_jsx("button", { type: "button", className: "sidebar-show-handle", "aria-label": "\u5C55\u5F00\u5386\u53F2\u4F1A\u8BDD", onClick: () => setSidebarHidden(false), children: _jsx("svg", { viewBox: "0 0 20 20", "aria-hidden": "true", children: _jsx("path", { d: "M8 4l6 6-6 6", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }) }) })), _jsx(ControlPanel, { prompt: prompt, setPrompt: setPrompt, onGenerate: handleGenerate, loading: loading, currentGraphName: currentGraph?.name, messages: currentMessages, onSelectSuggestion: setPrompt, disabled: !selectedGraphId, style: { width: columnWidths.control } }), _jsx("div", { className: "column-resizer", role: "separator", "aria-orientation": "vertical", "aria-label": "\u8C03\u6574\u5BF9\u8BDD\u9762\u677F\u5BBD\u5EA6", tabIndex: 0, onKeyDown: handleResizerKeyDown('control'), onMouseDown: handleResizeStart('control') })] })), _jsxs("div", { className: `canvas-panel ${canvasExpanded ? 'canvas-panel-expanded' : ''}`, children: [error && _jsx("div", { className: "p-3 text-sm text-red-300 bg-red-900/40 rounded-md", children: error }), _jsx(GraphCanvas, { nodes: nodes, edges: edges, viewMode: viewMode, onViewModeChange: setViewMode, loading: loading, theme: theme, onToggleTheme: toggleTheme, isFullScreen: canvasExpanded, onToggleFullScreen: toggleCanvasFull })] })] }));
}
export default App;
