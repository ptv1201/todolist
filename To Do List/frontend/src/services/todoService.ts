import type Todo from "../types/todo";


const API_URL = "/api/todos";

const TodoService = {
  async getTodos(): Promise<Todo[]> {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Không thể tải danh sách việc làm");
    return res.json();
  },

  async addTodo(text: string): Promise<void> {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error("Không thể thêm việc mới");
  },

  async toggleTodo(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/${id}/toggle`, { method: "PATCH" });
    if (!res.ok) throw new Error("Không thể thay đổi trạng thái");
  },

  async deleteTodo(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Không thể xoá việc làm");
  },
  // update todo text
  async updateTodo(id: number, text: string): Promise<void> {
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  },

  //push todo up
  async pushTodoUp(id: number): Promise<void> {
    const res= await fetch(`${API_URL}/${id}/move-up`, { method: "PATCH" });
    if (!res.ok) throw new Error("Không thể chuyển lên");
  },

  //push todo down
  async pushTodoDown(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/${id}/move-down`, { method: "PATCH" });
     if (!res.ok) throw new Error("Không thể chuyển xuống");
  },

};

export default TodoService;
