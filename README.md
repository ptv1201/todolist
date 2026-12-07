# Productivity Hub – To-do List & Reading List

Ứng dụng web nhỏ gồm hai tab:

- **To-do List:** thêm, sửa, đánh dấu hoàn thành và xóa công việc.
- **Reading List:** lưu tài liệu cần đọc (tên và đường dẫn PDF). Bấm vào trạng thái để chuyển vòng *chưa đọc → đang đọc → đã đọc*.

## Công nghệ

- **Frontend:** React 19 + TypeScript + Vite (thư mục `To Do List/frontend`)
- **Backend:** Node.js + Express 5 + TypeScript (thư mục `To Do List/backend`)
- **Cơ sở dữ liệu:** MySQL (thư viện `mysql2`)

## API

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/todos` | Danh sách công việc |
| POST | `/api/todos` | Thêm công việc `{ "text": "..." }` |
| PATCH | `/api/todos/:id` | Sửa nội dung `{ "text": "..." }` |
| PATCH | `/api/todos/:id/toggle` | Đảo trạng thái hoàn thành |
| DELETE | `/api/todos/:id` | Xóa công việc |
| GET | `/api/readings` | Danh sách tài liệu |
| POST | `/api/readings` | Thêm tài liệu `{ "name": "...", "link": "..." }` |
| PATCH | `/api/readings/:id/status` | Chuyển trạng thái đọc |
| DELETE | `/api/readings/:id` | Xóa tài liệu |

## Chạy thử

Yêu cầu: Node.js 18 trở lên, MySQL.

### 1. Tạo cơ sở dữ liệu

```sql
CREATE DATABASE todolist CHARACTER SET utf8mb4;
USE todolist;

CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text VARCHAR(255) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE readings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  link VARCHAR(500),
  status VARCHAR(20) NOT NULL DEFAULT 'chưa đọc'
);
```

### 2. Backend (cổng 4000)

Tạo file `To Do List/backend/.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mat_khau_mysql
DB_NAME=todolist
PORT=4000
```

Rồi chạy:

```bash
cd "To Do List/backend"
npm install
npm run build
npm start
```

### 3. Frontend (cổng 5173)

```bash
cd "To Do List/frontend"
npm install
npm run dev
```

Mở http://localhost:5173. Vite tự chuyển các request `/api` sang backend ở cổng 4000.
