import { useState, useEffect } from 'preact/hooks';
import type { ServerConfig } from '../types';

interface Props {
  server?: ServerConfig | null;
  onSave: (server: Omit<ServerConfig, 'id'>) => void;
  onClose: () => void;
}

export default function ServerModal({ server, onSave, onClose }: Props) {
  const [name, setName] = useState('');
  const [host, setHost] = useState('');
  const [port, setPort] = useState('22');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (server) {
      setName(server.name);
      setHost(server.host);
      setPort(String(server.port));
      setUsername(server.username);
      setPassword(server.password);
    }
  }, [server]);

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    onSave({
      name,
      host,
      port: parseInt(port) || 22,
      username,
      password,
    });
  };

  return (
    <div class="modal-overlay" onClick={onClose}>
      <div class="modal-card" onClick={(e) => e.stopPropagation()}>
        <div class="modal-header">
          <h3>{server ? '编辑服务器' : '添加服务器'}</h3>
          <button class="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div class="form-group">
            <label>名称</label>
            <input
              type="text"
              value={name}
              onInput={(e) => setName(e.currentTarget.value)}
              placeholder="My Server"
              required
            />
          </div>
          <div class="form-group">
            <label>主机</label>
            <input
              type="text"
              value={host}
              onInput={(e) => setHost(e.currentTarget.value)}
              placeholder="192.168.1.100"
              required
            />
          </div>
          <div class="form-group">
            <label>端口</label>
            <input
              type="number"
              value={port}
              onInput={(e) => setPort(e.currentTarget.value)}
              placeholder="22"
            />
          </div>
          <div class="form-group">
            <label>用户名</label>
            <input
              type="text"
              value={username}
              onInput={(e) => setUsername(e.currentTarget.value)}
              placeholder="root"
              required
            />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input
              type="password"
              value={password}
              onInput={(e) => setPassword(e.currentTarget.value)}
              placeholder="••••••"
            />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" onClick={onClose}>
              取消
            </button>
            <button type="submit" class="btn-save">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
