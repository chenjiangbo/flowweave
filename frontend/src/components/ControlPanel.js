import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useEffect } from 'react';
import { ChatBubble } from './ChatBubble';
const QUICK_SUGGESTIONS = [
    '梳理一下 CRM 客户入职的流程节点',
    '把供应链质检阶段可视化，标出关键责任人',
    '规划一套 AI agent 协同写代码的流程',
];
export const ControlPanel = ({ prompt, setPrompt, onGenerate, loading, currentGraphName, messages, onSelectSuggestion, disabled, style, }) => {
    const hasMessages = messages.length > 0;
    const chatWindowRef = useRef(null);
    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);
    const handleSubmit = (event) => {
        event.preventDefault();
        onGenerate();
    };
    return (_jsxs("div", { className: "control-panel", style: style, children: [_jsx("div", { className: "chat-window", ref: chatWindowRef, children: hasMessages ? (messages.map((message) => _jsx(ChatBubble, { message: message }, message.id))) : (_jsxs("div", { className: "chat-empty", children: [_jsx("p", { className: "text-sm text-gray-300", children: "\u8FD8\u6CA1\u6709\u5BF9\u8BDD\uFF0C\u5148\u4ECE\u4E00\u4E2A\u63D0\u793A\u5F00\u59CB\u5427\u3002" }), _jsx("div", { className: "chat-suggestions", children: QUICK_SUGGESTIONS.map((text) => (_jsx("button", { type: "button", onClick: () => onSelectSuggestion(text), className: "suggestion-chip", children: text }, text))) })] })) }), _jsx("form", { className: "chat-input", onSubmit: handleSubmit, children: _jsxs("div", { className: "chat-input-shell", children: [_jsx("textarea", { id: "prompt", value: prompt, onChange: (e) => setPrompt(e.target.value), className: "textarea compact", placeholder: disabled ? '请选择左侧会话后再输入' : '输入您的业务流程描述...', rows: 3, disabled: disabled }), _jsx("button", { type: "submit", className: "chat-send-button", "aria-label": "\u53D1\u9001\u5230\u753B\u5E03", disabled: loading || !prompt.trim() || disabled, children: loading ? (_jsx("span", { className: "chat-send-loading" })) : (_jsx("span", { className: "chat-send-icon", "aria-hidden": "true", children: "\u21A9\uFE0E" })) })] }) })] }));
};
