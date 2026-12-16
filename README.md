# english-learn

Ứng dụng web học ngữ pháp tiếng Anh trọng tâm cho người Việt, biên soạn theo tài liệu *Ngữ pháp tiếng Anh* (Mai Lan Hương & Hà Thanh Uyên, bản 2020).

## Tính năng chính (v2)

- **Cấu trúc 3 cấp độ**: **6 Chương → 19 Nhóm chủ điểm → 65 Bài học nhỏ** (`1.1.1` – `6.2.2`).
- **Bài tập điền từ (650 câu)**: Mỗi bài học gồm 10 câu điền từ chuẩn hóa đáp án; đạt **≥ 8/10 (80%)** tự động đánh dấu hoàn thành (không lộ đáp án/giải thích).
- **Tìm kiếm & Bộ lọc**: Tìm kiếm không phân biệt dấu tiếng Việt, kết hợp bộ lọc **Tất cả / Chưa học / Đã lưu** (`AND`), cùng tính năng đánh dấu bài học (**Lưu bài học**).
- **Dark Mode**: Tự động theo cấu hình hệ điều hành (`prefers-color-scheme`) ngay trước khi render, hỗ trợ chuyển đổi Sáng/Tối lưu trong `localStorage` (`english_app_theme_v1`).
- **Kiến trúc 3 tab**: **Ngữ pháp** (`/grammar`), **Từ vựng** (`/vocabulary` — *Coming soon*), **IELTS** (`/ielts` — *Coming soon*).
- **Lưu trữ cục bộ (`localStorage`)**: Tiến độ học tập được lưu tại key `english_app_progress_v2` (không cần backend/đăng nhập).

## Công nghệ sử dụng

- React 19 + TypeScript + Vite 8 (port `5173`)
- Tailwind CSS v4 (`@tailwindcss/vite`, `@custom-variant dark`)
- React Router (`react-router-dom`) + Lucide Icons
- Vitest + React Testing Library + jsdom + Oxlint

## Cài đặt & Khởi chạy

```bash
# Cài đặt dependencies và khởi chạy dev server (port 5173)
make run

# Hoặc dùng pnpm trực tiếp
pnpm install
pnpm dev
```

## Kiểm tra chất lượng

```bash
# Chạy đầy đủ typecheck, lint, test và build
make check

# Từng bước riêng lẻ
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```
