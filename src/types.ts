export interface ServerConfig {
  id: string;
  name: string;
  host: string;
  port: number;
  username: string;
  password: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  agent: string;
}

export const AI_AGENTS = [
  { id: 'general', name: '通用助手' },
  { id: 'devops', name: '运维专家' },
  { id: 'security', name: '安全顾问' },
  { id: 'code', name: '代码助手' },
] as const;
