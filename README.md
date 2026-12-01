# StudyFlow – Quản lý công việc học tập và cá nhân

## 1. Giới thiệu

StudyFlow là website hỗ trợ quản lý công việc học tập và cá nhân theo mô hình Kanban. Ứng dụng giúp người dùng theo dõi tiến độ, quản lý thời hạn và sắp xếp công việc một cách trực quan.

Dự án được xây dựng trong khuôn khổ bài thực hành môn Thiết kế Web.

## 2. Công nghệ sử dụng

- React 18
- TypeScript (strict mode)
- Vite
- Tailwind CSS
- React Router v6
- Context API và useReducer
- Vitest
- ESLint

## 3. Chức năng chính

### Quản lý công việc Kanban
- Hiển thị công việc theo ba trạng thái: Cần làm, Đang làm và Hoàn thành.
- Thêm, chỉnh sửa và xóa công việc.
- Thay đổi trạng thái công việc.
- Lưu dữ liệu bằng localStorage.

### So sánh nhiều mục
- Chọn nhiều công việc để so sánh.
- So sánh tên, danh mục, độ ưu tiên, ngày bắt đầu, ngày hết hạn và trạng thái.
- Cho phép loại bỏ từng công việc khỏi danh sách so sánh.

### Lọc theo khoảng ngày
- Lọc công việc theo ngày hết hạn.
- Kiểm tra khoảng ngày không hợp lệ.
- Hiển thị số lượng kết quả sau khi lọc.

### Đa ngôn ngữ
- Hỗ trợ tiếng Việt và tiếng Anh.
- Chuyển đổi ngôn ngữ không cần tải lại trang.
- Lưu lựa chọn ngôn ngữ vào localStorage.

### Giao diện
- Hỗ trợ Light Mode và Dark Mode.
- Thiết kế Responsive cho Desktop, Tablet và Mobile.

## 4. Cài đặt và chạy dự án

Yêu cầu: Node.js và npm.

Clone repository:

```bash
git clone https://github.com/TitanTurtle1901/6651071049-lab2-kanban.git
```

Di chuyển vào thư mục dự án:

```bash
cd 6651071049-lab2-kanban
```

Cài đặt thư viện:

```bash
npm install
```

Chạy môi trường phát triển:

```bash
npm run dev
```

## 5. Kiểm tra chất lượng

Kiểm tra TypeScript:

```bash
npx tsc --noEmit
```

Kiểm tra ESLint:

```bash
npx eslint .
```

Chạy kiểm thử:

```bash
npm run test
```

Build production:

```bash
npm run build
```

## 6. Cấu trúc thư mục

```text
src/
├── assets/
├── components/
├── contexts/
├── data/
├── hooks/
├── pages/
├── types/
├── App.tsx
├── main.tsx
├── utils.ts
├── utils.test.ts
└── index.css

design/
screenshots/
public/
```

## 7. Repository

GitHub: https://github.com/TitanTurtle1901/6651071049-lab2-kanban
Website: https://6651071049-lab2-kanban.vercel.app

## 8. Tác giả

Sinh viên thực hiện: Nguyễn Hoàng Nhật

MSSV: 6651071049