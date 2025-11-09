import React, { FormEvent, useRef, useEffect } from 'react';
import { ChatBubble } from './ChatBubble';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
};

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  loading: boolean;
  currentGraphName?: string;
  messages: ChatMessage[];
  onSelectSuggestion: (value: string) => void;
  disabled: boolean;
  style?: React.CSSProperties;
}

const QUICK_SUGGESTIONS = [
  '梳理一下 CRM 客户入职的流程节点',
  '把供应链质检阶段可视化，标出关键责任人',
  '规划一套 AI agent 协同写代码的流程',
];

export const ControlPanel: React.FC<ControlPanelProps> = ({
  prompt,
  setPrompt,
  onGenerate,
  loading,
  currentGraphName,
  messages,
  onSelectSuggestion,
  disabled,
  style,
}) => {
  const hasMessages = messages.length > 0;
  const chatWindowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onGenerate();
  };

  return (
    <div className="control-panel" style={style}>
      <div className="chat-window" ref={chatWindowRef}>
        {hasMessages ? (
          messages.map((message) => <ChatBubble key={message.id} message={message} />)
        ) : (
          <div className="chat-empty">
            <p className="text-sm text-gray-300">还没有对话，先从一个提示开始吧。</p>
            <div className="chat-suggestions">
              {QUICK_SUGGESTIONS.map((text) => (
                <button
                  type="button"
                  key={text}
                  onClick={() => onSelectSuggestion(text)}
                  className="suggestion-chip"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form className="chat-input" onSubmit={handleSubmit}>
        <div className="chat-input-shell">
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="textarea compact"
            placeholder={disabled ? '请选择左侧会话后再输入' : '输入您的业务流程描述...'}
            rows={3}
            disabled={disabled}
          />
          <button
            type="submit"
            className="chat-send-button"
            aria-label="发送到画布"
            disabled={loading || !prompt.trim() || disabled}
          >
            {loading ? (
              <span className="chat-send-loading" />
            ) : (
              <span className="chat-send-icon" aria-hidden="true">↩︎</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
