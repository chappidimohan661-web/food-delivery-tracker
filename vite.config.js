import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
    const isProduction = mode === "production";

    return {
        base: "./",

        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./src", import.meta.url)),
                "@config": fileURLToPath(
                    new URL("./config.js", import.meta.url)
                ),
                "@api": fileURLToPath(
                    new URL("./src/api.js", import.meta.url)
                ),
                "@styles": fileURLToPath(
                    new URL("./src/style.css", import.meta.url)
                ),
                "@assets": fileURLToPath(
                    new URL("./src/assets", import.meta.url)
                )
            }
        },

        define: {
            __APP_ENV__: JSON.stringify(mode)
        },

        build: {
            target: "es2022",
            sourcemap: !isProduction,
            minify: "esbuild",
            cssMinify: true,
            assetsInlineLimit: 4096,
            chunkSizeWarningLimit: 1000,
            reportCompressedSize: true
        },

        server: {
            host: "localhost",
            port: 5173,
            strictPort: false
        },

        preview: {
            host: "localhost",
            port: 4173
        }
    };
});