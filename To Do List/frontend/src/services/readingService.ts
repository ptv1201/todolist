import type Reading from "../types/reading";
const API_URL = "/api/readings";


const ReadingService = {
  async getReadings(): Promise<Reading[]> {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Không thể tải danh sách đọc");
    return res.json();
  },

  async addReading(name: string, link: string) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, link }),
    });
    if (!res.ok) throw new Error("Không thể thêm link mới");
  },

  async toggleStatus(id: number) {
    const res = await fetch(`${API_URL}/${id}/status`, { method: "PATCH" });
    if (!res.ok) throw new Error("Không thể đổi trạng thái đọc");
  },

  async deleteReading(id: number) {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Không thể xoá link đọc");
  },

  async searchReading(search: string) {
    const res = await fetch(`${API_URL}/search?name=${encodeURIComponent(search)}`);
    if (!res.ok) throw new Error("Không thể tải danh sách đọc");
    return res.json();
  },
};

export default ReadingService;
