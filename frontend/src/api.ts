const RAW_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';
const NORMALIZED_BASE = RAW_BASE.replace(/\/$/, '');
const API_PREFIX = NORMALIZED_BASE.endsWith('/api') ? NORMALIZED_BASE : `${NORMALIZED_BASE}/api`;

export interface Graph {
  id: string;
  name: string;
  status: 'drafting' | 'drawing';
  ownerId?: string | null;
  flowData?: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_PREFIX}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
    ...options,
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || '请求失败');
  }
  return response.json();
}

export const api = {
  listGraphs: () => request<Graph[]>('/graphs'),

  createGraph: (name: string) =>
    request<Graph>('/graphs', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),

  chat: (prompt: string, graphId: string) =>
    request<{ type: 'text'; content: string; newTitle?: string }>(
      `/graphs/${graphId}/chat`,
      {
        method: 'POST',
        body: JSON.stringify({ prompt }),
      }
    ),

  generateGraph: (graphId: string) =>
    request<{ newFlowData: { nodes: unknown[]; edges: unknown[] } }>(
      `/graphs/${graphId}/generate`,
      {
        method: 'POST',
      }
    ),
};
