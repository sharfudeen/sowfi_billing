
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import fs from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';

export default defineConfig({
    appType: 'custom',

    // Path aliases
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./resources', import.meta.url)),
        },
    },

    plugins: [
        {
            name: 'clientarea-dev-entry',
            enforce: 'pre',

            configureServer(server) {
                return () => {
                    server.middlewares.use(async (req, res, next) => {
                        const url = req.url?.split('?')[0];

                        const isClientArea =
                            url === '/' ||
                            url === '/clientarea' ||
                            url === '/clientarea/' ||
                            url?.startsWith('/clientarea/');

                        if (req.method !== 'GET' || !isClientArea) {
                            return next();
                        }

                        try {
                            const indexPath = path.resolve(
                                process.cwd(),
                                'index.html'
                            );

                            const source = await fs.readFile(
                                indexPath,
                                'utf-8'
                            );

                            const html = await server.transformIndexHtml(
                                req.url,
                                source
                            );

                            res.statusCode = 200;
                            res.setHeader(
                                'Content-Type',
                                'text/html; charset=utf-8'
                            );

                            res.end(html);
                        } catch (error) {
                            next(error);
                        }
                    });
                };
            },
        },

        vue(),

        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.js',
            ],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),

        tailwindcss(),
    ],

    server: {
        host: 'localhost',
        port: 5173,
        strictPort: true,

        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
