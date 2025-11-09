var _a, _b;
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: Number((_a = process.env.FRONTEND_PORT) !== null && _a !== void 0 ? _a : 3000),
        proxy: {
            '/api': (_b = process.env.VITE_API_BASE_URL) !== null && _b !== void 0 ? _b : 'http://localhost:5000',
        },
    },
});
