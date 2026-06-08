import { useState, useCallback, useEffect } from 'preact/hooks';
import Sidebar from './components/Sidebar';
import Terminal from './components/Terminal';
import ChatPanel from './components/ChatPanel';
import ServerModal from './components/ServerModal';
import SettingsPanel from './components/SettingsPanel';
import ActivityBar from './components/ActivityBar';
import type { ActivityPanel } from './components/ActivityBar';
import type { ServerConfig, ChatSession, ChatMessage, AppSettings } from './types';
import { DEFAULT_SETTINGS } from './types';
import './App.css';

let idCounter = 0;
const genId = () => String(++idCounter);

// Load settings from localStorage
function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem('aishell_settings');
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_SETTINGS;
}

function saveSettings(s: AppSettings) {
  localStorage.setItem('aishell_settings', JSON.stringify(s));
}

// AI mock reply
const AI_REPLIES = [
  '收到！让我来帮你分析一下这个问题。',
  '好的，这是一个常见的运维场景。建议你先检查日志文件。',
  '根据我的分析，这个问题可能与网络配置有关。请检查 `/etc/network/interfaces`。',
  '你可以尝试以下命令：\n```\nsudo systemctl restart sshd\nsudo journalctl -u sshd -f\n```',
  '这个错误通常是由权限不足导致的，建议使用 `sudo` 执行相关命令。',
  '已为你生成排查方案，请按步骤操作并反馈结果。',
  '建议先备份数据，然后进行以下操作...',
  '从日志来看，服务已经恢复正常运行了。',
];

export default function App() {
  // Server state
  const [servers, setServers] = useState<ServerConfig[]>([]);
  const [currentServer, setCurrentServer] = useState<ServerConfig | null>(null);
  const [modalServer, setModalServer] = useState<ServerConfig | null | undefined>(undefined);

  // Chat state
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  // Settings state
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  const handleSettingsChange = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      return next;
    });
  }, []);

  // Apply theme & font size to root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.style.setProperty('--app-font-size', settings.fontSize + 'px');
  }, [settings.theme, settings.fontSize]);

  // Activity bar state
  const [activePanel, setActivePanel] = useState<ActivityPanel | null>('servers');

  // Resize state
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [chatWidth, setChatWidth] = useState(360);

  const currentSession = chatSessions.find((s) => s.id === currentSessionId) || null;

  // ---- Server CRUD ----
  const handleSaveServer = useCallback(
    (data: Omit<ServerConfig, 'id'>) => {
      if (modalServer && modalServer.id) {
        // Edit
        setServers((prev) =>
          prev.map((s) => (s.id === modalServer.id ? { ...s, ...data } : s))
        );
        if (currentServer?.id === modalServer.id) {
          setCurrentServer({ ...modalServer, ...data });
        }
      } else {
        // Add
        const newServer: ServerConfig = { id: genId(), ...data };
        setServers((prev) => [...prev, newServer]);
      }
      setModalServer(undefined);
    },
    [modalServer, currentServer]
  );

  const handleDeleteServer = useCallback(
    (id: string) => {
      setServers((prev) => prev.filter((s) => s.id !== id));
      if (currentServer?.id === id) {
        setCurrentServer(null);
      }
    },
    [currentServer]
  );

  // ---- Chat ----
  const handleNewSession = useCallback(() => {
    const session: ChatSession = {
      id: genId(),
      title: `新对话 ${chatSessions.length + 1}`,
      messages: [],
      agent: 'general',
    };
    setChatSessions((prev) => [...prev, session]);
    setCurrentSessionId(session.id);
  }, [chatSessions.length]);

  const handleSendMessage = useCallback(
    (content: string) => {
      if (!currentSessionId) {
        // Auto-create session
        handleNewSession();
      }

      const userMsg: ChatMessage = {
        id: genId(),
        role: 'user',
        content,
        timestamp: Date.now(),
      };

      const aiMsg: ChatMessage = {
        id: genId(),
        role: 'assistant',
        content: AI_REPLIES[Math.floor(Math.random() * AI_REPLIES.length)],
        timestamp: Date.now() + 500,
      };

      setChatSessions((prev) => {
        const targetId = currentSessionId || prev[prev.length - 1]?.id;
        return prev.map((s) =>
          s.id === targetId
            ? {
                ...s,
                messages: [...s.messages, userMsg, aiMsg],
                title:
                  s.messages.length === 0
                    ? content.slice(0, 20) + (content.length > 20 ? '...' : '')
                    : s.title,
              }
            : s
        );
      });

      if (!currentSessionId) {
        // Will be the last session
        setCurrentSessionId(null); // trigger re-read
      }
    },
    [currentSessionId, handleNewSession]
  );

  // ---- Activity bar ----
  const handleTogglePanel = useCallback((panel: ActivityPanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  }, []);

  // ---- Resize handlers ----
  const handleSidebarResize = useCallback((e: MouseEvent) => {
    const startX = e.clientX;
    const startWidth = sidebarWidth;
    const onMove = (ev: MouseEvent) => {
      const delta = ev.clientX - startX;
      setSidebarWidth(Math.max(180, Math.min(400, startWidth + delta)));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [sidebarWidth]);

  const handleChatResize = useCallback((e: MouseEvent) => {
    const startX = e.clientX;
    const startWidth = chatWidth;
    const onMove = (ev: MouseEvent) => {
      const delta = startX - ev.clientX;
      setChatWidth(Math.max(280, Math.min(500, startWidth + delta)));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [chatWidth]);

  return (
    <div class="app">
      {/* Left Sidebar */}
      {activePanel === 'servers' && (
        <>
          <div class="sidebar-wrap" style={{ width: sidebarWidth + 'px' }}>
            <Sidebar
              servers={servers}
              currentServer={currentServer}
              onSelect={setCurrentServer}
              onAdd={() => setModalServer(null)}
              onEdit={setModalServer}
              onDelete={handleDeleteServer}
            />
          </div>
          <div class="resize-handle" onMouseDown={handleSidebarResize}></div>
        </>
      )}

      {/* Settings Panel */}
      {activePanel === 'settings' && (
        <>
          <div class="sidebar-wrap" style={{ width: sidebarWidth + 'px' }}>
            <SettingsPanel settings={settings} onChange={handleSettingsChange} />
          </div>
          <div class="resize-handle" onMouseDown={handleSidebarResize}></div>
        </>
      )}

      {/* Center Terminal */}
      <div class="center-area">
        <Terminal server={currentServer} />
      </div>

      {/* Chat resize handle */}
      <div class="resize-handle" onMouseDown={handleChatResize}></div>

      {/* Right Chat Panel */}
      <div class="chat-wrap" style={{ width: chatWidth + 'px' }}>
        <ChatPanel
          sessions={chatSessions}
          currentSession={currentSession}
          onNewSession={handleNewSession}
          onSwitchSession={setCurrentSessionId}
          onSendMessage={handleSendMessage}
        />
      </div>

      {/* Activity Bar - far right */}
      <ActivityBar activePanel={activePanel} onToggle={handleTogglePanel} />

      {/* Server Modal */}
      {modalServer !== undefined && (
        <ServerModal
          server={modalServer}
          onSave={handleSaveServer}
          onClose={() => setModalServer(undefined)}
        />
      )}
    </div>
  );
}
