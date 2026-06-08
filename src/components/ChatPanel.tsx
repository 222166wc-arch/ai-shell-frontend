import { useState, useEffect, useRef } from 'preact/hooks';
import type { ChatSession } from '../types';
import { AI_AGENTS } from '../types';

interface Props {
  sessions: ChatSession[];
  currentSession: ChatSession | null;
  onNewSession: () => void;
  onSwitchSession: (id: string) => void;
  onSendMessage: (content: string) => void;
}

export default function ChatPanel({
  sessions,
  currentSession,
  onNewSession,
  onSwitchSession,
  onSendMessage,
}: Props) {
  const [input, setInput] = useState('');
  const [showSessionList, setShowSessionList] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentSession?.messages.length]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    onSendMessage(text);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const currentAgent = AI_AGENTS.find(
    (a) => a.id === (currentSession?.agent || 'general')
  );

  return (
    <div class="chat-panel">
      <div class="chat-header">
        <span class="chat-title">AI 助手</span>
        <div class="chat-header-actions">
          <button
            class="icon-btn"
            title="会话列表"
            onClick={() => setShowSessionList(!showSessionList)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Zm0 5h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Zm0 5h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z" />
            </svg>
          </button>
          <button class="icon-btn" title="新建对话" onClick={onNewSession}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Session list dropdown */}
      {showSessionList && (
        <div class="session-dropdown">
          {sessions.length === 0 && (
            <div class="session-empty">暂无会话</div>
          )}
          {sessions.map((s) => (
            <div
              key={s.id}
              class={`session-item ${currentSession?.id === s.id ? 'active' : ''}`}
              onClick={() => {
                onSwitchSession(s.id);
                setShowSessionList(false);
              }}
            >
              <span class="session-item-title">{s.title}</span>
              <span class="session-item-count">{s.messages.length} 条</span>
            </div>
          ))}
        </div>
      )}

      {/* Messages */}
      <div class="chat-messages">
        {!currentSession || currentSession.messages.length === 0 ? (
          <div class="chat-empty">
            <div class="chat-empty-icon">💬</div>
            <div>开始一个新的对话</div>
            <div class="chat-empty-sub">
              当前智能体：{currentAgent?.name || '通用助手'}
            </div>
          </div>
        ) : (
          currentSession.messages.map((msg) => (
            <div key={msg.id} class={`chat-msg ${msg.role}`}>
              <div class="chat-msg-avatar">
                {msg.role === 'assistant' ? '🤖' : '👤'}
              </div>
              <div class="chat-msg-body">
                <div class="chat-msg-content">{msg.content}</div>
                <div class="chat-msg-time">{formatTime(msg.timestamp)}</div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div class="chat-input-area">
        <div class="chat-input-top">
          <select
            class="agent-select"
            value={currentSession?.agent || 'general'}
            onChange={() => {
              /* agent change handled by parent */
            }}
          >
            {AI_AGENTS.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
        <div class="chat-input-row">
          <textarea
            class="chat-input"
            value={input}
            onInput={(e) => setInput(e.currentTarget.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入消息... (Enter 发送)"
            rows={2}
          />
          <button
            class="send-btn"
            onClick={handleSend}
            disabled={!input.trim()}
            title="发送"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M.989 8 .064 2.68a1.342 1.342 0 0 1 1.85-1.462l13.402 5.744a1.13 1.13 0 0 1 0 2.076L1.913 14.782a1.343 1.343 0 0 1-1.85-1.463L.99 8Zm.703-5.228L2.18 7.25h5.07a.75.75 0 0 1 0 1.5H2.18l-.488 4.478L14.225 8 1.692 2.772Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
