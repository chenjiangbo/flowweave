import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
// Simple SVG icons for copy and checkmark
const CopyIcon = () => (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }), _jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })] }));
const CheckIcon = () => (_jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("polyline", { points: "20 6 9 17 4 12" }) }));
export const ChatBubble = ({ message }) => {
    const [isCopied, setIsCopied] = useState(false);
    const handleCopy = (e) => {
        e.stopPropagation(); // Prevent any parent onClick handlers from firing
        navigator.clipboard.writeText(message.content).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
        });
    };
    const roleName = message.role === 'user' ? '我' : message.role === 'assistant' ? 'Flow Assistant' : '系统';
    const time = new Date(message.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    return (_jsxs("div", { className: `chat-message chat-message-${message.role}`, children: [_jsxs("div", { className: "chat-message-header", children: [_jsx("span", { className: "chat-message-role", children: roleName }), _jsxs("div", { className: "chat-message-actions", children: [_jsx("span", { className: "chat-message-time", children: time }), _jsx("button", { onClick: handleCopy, className: "chat-copy-button", title: "\u590D\u5236\u5185\u5BB9", children: isCopied ? _jsx(CheckIcon, {}) : _jsx(CopyIcon, {}) })] })] }), _jsx("div", { className: "chat-message-content", children: _jsx("p", { children: message.content }) })] }));
};
