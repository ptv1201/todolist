// src/services/readingService.ts
import axios from "axios";

const API_URL = "/api/readings";

const ReadingService = {
  async getReadings() {
    const res = await axios.get(API_URL, { withCredentials: true });
    return res.data;
  },

  async addReading(name: string, link: string) {
    const res = await axios.post(API_URL, { name, link }, { withCredentials: true });
    return res.data;
  },

 async toggleStatus(id: number, status: string) {
  const res = await axios.patch(`${API_URL}/${id}/status`, { status }, { withCredentials: true });
  return res.data;
},

  async deleteReading(id: number) {
    const res = await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
    return res.data;
  },

  async searchReading(search: string) {
    const res = await axios.get(
      `${API_URL}/search?name=${encodeURIComponent(search)}`,
      { withCredentials: true }
    );
    return res.data;
  },

  async updateNote(id: number, note: string) {
  const res = await axios.patch(
    `${API_URL}/${id}/note`,
    { note },
    { withCredentials: true }
  );
  return res.data;
},
};

export default ReadingService;