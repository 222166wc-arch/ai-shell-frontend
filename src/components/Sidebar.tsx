import type { ServerConfig } from '../types';

interface Props {
  servers: ServerConfig[];
  currentServer: ServerConfig | null;
  onSelect: (server: ServerConfig) => void;
  onAdd: () => void;
  onEdit: (server: ServerConfig) => void;
  onDelete: (id: string) => void;
}

export default function Sidebar({
  servers,
  currentServer,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div class="sidebar">
      <div class="sidebar-header">
        <span class="sidebar-title">SSH 服务器</span>
        <button class="icon-btn" onClick={onAdd} title="添加服务器">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z" />
          </svg>
        </button>
      </div>
      <div class="server-list">
        {servers.length === 0 && (
          <div class="empty-hint">暂无服务器，点击 + 添加</div>
        )}
        {servers.map((server) => (
          <div
            key={server.id}
            class={`server-item ${currentServer?.id === server.id ? 'active' : ''}`}
            onClick={() => onSelect(server)}
          >
            <div class="server-info">
              <svg
                class="server-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v1A1.5 1.5 0 0 1 12.5 6h-9A1.5 1.5 0 0 1 2 4.5v-1Zm1.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-9ZM2 9.5A1.5 1.5 0 0 1 3.5 8h9A1.5 1.5 0 0 1 14 9.5v1A1.5 1.5 0 0 1 12.5 12h-9A1.5 1.5 0 0 1 2 10.5v-1Zm1.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-9Z" />
              </svg>
              <div class="server-text">
                <span class="server-name">{server.name}</span>
                <span class="server-addr">
                  {server.host}:{server.port}
                </span>
              </div>
            </div>
            <div class="server-actions">
              <button
                class="icon-btn-sm"
                title="编辑"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(server);
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm.176 4.823L9.75 4.81l-6.286 6.287a.253.253 0 0 0-.064.108l-.558 1.953 1.953-.558a.253.253 0 0 0 .108-.064Zm1.238-3.763a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Z" />
                </svg>
              </button>
              <button
                class="icon-btn-sm danger"
                title="删除"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(server.id);
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M6.5 1.75a.25.25 0 0 1 .25-.25h2.5a.25.25 0 0 1 .25.25V3h-3V1.75Zm4.5 0V3h3.25a.75.75 0 0 1 0 1.5H13v8.75A1.75 1.75 0 0 1 11.25 15h-6.5A1.75 1.75 0 0 1 3 13.25V4.5H1.75a.75.75 0 0 1 0-1.5H5V1.75C5 .784 5.784 0 6.75 0h2.5C10.216 0 11 .784 11 1.75ZM4.496 6.675l.66 6.6a.25.25 0 0 0 .249.225h5.19a.25.25 0 0 0 .249-.225l.66-6.6a.75.75 0 0 1 1.492.149l-.66 6.6A1.75 1.75 0 0 1 10.593 15h-5.186a1.75 1.75 0 0 1-1.741-1.575l-.66-6.6a.75.75 0 1 1 1.492-.15ZM6.5 7.5a.5.5 0 0 1 .5.5v3.5a.5.5 0 0 1-1 0V8a.5.5 0 0 1 .5-.5Zm3 0a.5.5 0 0 1 .5.5v3.5a.5.5 0 0 1-1 0V8a.5.5 0 0 1 .5-.5Z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
