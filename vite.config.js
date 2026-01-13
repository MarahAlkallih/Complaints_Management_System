import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000" ,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
  // تعريف متغيرات البيئة التي يمكن استخدامها في الكود
  define: {
    // يمكنك استخدام import.meta.env.VITE_API_BASE_URL في الكود
    // أو يمكنك استخدام القيمة مباشرة من هنا
  },
});
//"http://127.0.0.1:3000"