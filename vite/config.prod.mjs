// vite/config.prod.mjs
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'

const phasermsg = () => {
    return {
        name: 'phasermsg',
        buildStart() {
            process.stdout.write(`Building for production...\n`);
        },
        buildEnd() {
            const line = "---------------------------------------------------------";
            const msg = `❤️❤️❤️ Tell me about your game! - t.me/hikkathondev ❤️❤️❤️`;
            process.stdout.write(`${line}\n${msg}\n${line}\n`);
            
            process.stdout.write(`✨ Done ✨\n`);
        }
    }
}   

export default defineConfig({
    plugins: [ react(), phasermsg() ],
    base: './',
    logLevel: 'warning',
    build: {
        rollupOptions: {
            output: {
                manualChunks: (id) => {
                    if (id.includes('node_modules')) {
                        if (id.includes('phaser')) {
                            return 'phaser';
                        }
                        // Можно добавить vendor для остальных, если нужно
                        // return 'vendor';
                    }
                }
            }
        },
        minify: 'terser',
        terserOptions: {
            compress: {
                passes: 2
            },
            mangle: true,
            format: {
                comments: false
            }
        },
        define: {
            'window': 'window',
            'document': 'document'
        }
    },
    server: {
        port: 8080
    }
});