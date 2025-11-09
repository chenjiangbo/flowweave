import React, { useState } from 'react';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
};

interface ChatBubbleProps {
  message: ChatMessage;
}

// Simple SVG icons for copy and checkmark
const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent any parent onClick handlers from firing
    navigator.clipboard.writeText(message.content).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
    });
  };

  const roleName = message.role === 'user' ? '我' : message.role === 'assistant' ? 'Flow Assistant' : '系统';
  const time = new Date(message.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`chat-message chat-message-${message.role}`}>
      <div className="chat-message-header">
        <span className="chat-message-role">{roleName}</span>
        <div className="chat-message-actions">
          <span className="chat-message-time">{time}</span>
          <button onClick={handleCopy} className="chat-copy-button" title="复制内容">
            {isCopied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      </div>
      <div className="chat-message-content">
        <p>{message.content}</p>
      </div>
    </div>
  );
};