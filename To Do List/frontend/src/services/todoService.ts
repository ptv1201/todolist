// src/services/todoService.ts
import axios from "axios";

const API_URL = "/api/todos";

const todoService = {
  async getTodos() {
    const res = await axios.get(API_URL, { withCredentials: true });
    return res.data;
  },

  async addTodo(text: string) {
    const res = await axios.post(API_URL, { text }, { withCredentials: true });
    return res.data;
  },

  async toggleTodo(id: number) {
    const res = await axios.patch(`${API_URL}/${id}/toggle`, {}, { withCredentials: true });
    return res.data;
  },

  async deleteTodo(id: number) {
    const res = await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
    return res.data;
  },

  async updateTodo(id: number, text: string) {
    const res = await axios.patch(`${API_URL}/${id}`, { text }, { withCredentials: true });
    return res.data;
  },

  async updatePositions(positions: { id: number; position: number }[]) {
    const res = await axios.patch(API_URL, { positions }, { withCredentials: true });
    return res.data;
  },
};

export default todoService;