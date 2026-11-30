
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    host: "0.0.0.0",
    port: 5173,

    proxy: {
      "/auth": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/veiculos": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/motoristas": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/combustiveis": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/lavagens": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/manutencoes": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/despesas-ixc": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
});
