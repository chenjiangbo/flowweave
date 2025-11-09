const RAW_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';
const NORMALIZED_BASE = RAW_BASE.replace(/\/$/, '');
const API_PREFIX = NORMALIZED_BASE.endsWith('/api') ? NORMALIZED_BASE : `${NORMALIZED_BASE}/api`;
async function request(path, options) {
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
    listGraphs: () => request('/graphs'),
    createGraph: (name) => request('/graphs', {
        method: 'POST',
        body: JSON.stringify({ name }),
    }),
    chat: (prompt, graphId) => request(`/graphs/${graphId}/chat`, {
        method: 'POST',
        body: JSON.stringify({ prompt }),
    }).then((data) => data.newFlowData),
};
