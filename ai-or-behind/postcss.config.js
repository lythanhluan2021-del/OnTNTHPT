// App AI or Behind dùng CSS thuần (xem src/app/globals.css), không dùng Tailwind.
// File này chặn Next.js/PostCSS tìm ngược lên postcss.config.js ở gốc repo SINO
// (cấu hình tailwindcss + autoprefixer) khi build trên Vercel: nếu không có file
// này, bản build trên Vercel lỗi "Cannot find module 'tailwindcss'" vì
// tailwindcss không nằm trong dependencies của app này.
module.exports = { plugins: {} };
