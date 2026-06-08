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

export type ThemeId = 'dark' | 'light' | 'skyblue' | 'lightgreen';

export interface AppSettings {
  theme: ThemeId;
  fontSize: number;
}

export const THEMES: { id: ThemeId; name: string }[] = [
  { id: 'dark', name: '深色' },
  { id: 'light', name: '浅色' },
  { id: 'skyblue', name: '天蓝色' },
  { id: 'lightgreen', name: '浅绿色' },
];

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  fontSize: 13,
};
