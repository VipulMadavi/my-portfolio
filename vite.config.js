
import { defineConfig } from 'vite';
import { profile } from './src/data/portfolio.js';

const fields = {
    title: `${profile.name} | ${profile.headline}`,
    description: `${profile.summary} ${profile.availability}.`,
    ...profile,
};

export default defineConfig({
    plugins: [{
        name: 'portfolio-metadata',
        transformIndexHtml(html) {
            return html.replace(/\{\{(\w+)\}\}/g, (_, key) => fields[key]
                .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'));
        },
    }],
    base: './', // relative base path to ensure flexibility
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    }
});
