import { useEffect, useState } from "react";
import ReadingService from "../services/readingService";
import type Reading from "../types/reading";
import "../css/App.css";

function ReadingList() {
  const [items, setItems] = useState<Reading[]>([]);
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

  const handleNoteSave = async (id: number) => {
    await ReadingService.updateNote(id, notes[id] || "");
    setEditingNoteId(null);
    loadReadings();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    loadReadings();
  }, [debouncedSearch]);

  async function loadReadings() {
    if (search.trim()) {
      const data = await ReadingService.searchReading(search);
      setItems(data);
      return;
    }
    const data = await ReadingService.getReadings();
    setItems(data);
  }

  useEffect(() => {
    loadReadings();
  }, []);

  async function handleAdd() {
    if (!name.trim() || !link.trim()) return;
    await ReadingService.addReading(name, link);
    setName("");
    setLink("");
    loadReadings();
  }

  async function handleToggle(id: number, status: any) {
    await ReadingService.toggleStatus(id, status);
    loadReadings();
  }

  async function handleDelete(id: number) {
    await ReadingService.deleteReading(id);
    loadReadings();
  }

  return (
    <div className="formContainer">
      <div className="readingForm">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên tài liệu"
        />
        <input
          type="text"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Đường dẫn PDF"
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <div className="readingForm">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (!e.target.value.trim()) loadReadings();
          }}
          placeholder="Tìm tài liệu"
        />
        <button onClick={loadReadings}>Tìm</button>
      </div>

      <div className="readingItems">
        {items.map((item) => (
          <div key={item.id} className="readingItem">
            <a href={item.link} target="_blank" rel="noopener noreferrer">{item.name}</a>
            <span>

              <select
                value={item.status}
                onChange={(e) => handleToggle(item.id, e.target.value)}
              >
                <option value="chưa đọc">Chưa đọc</option>
                <option value="đang đọc">Đang đọc</option>
                <option value="đã đọc">Đã đọc</option>
              </select>
            </span>
            <button onClick={() => handleDelete(item.id)}>Xóa</button>
            <button
              onClick={() => setEditingNoteId(item.id)}
              style={{ marginLeft: 8 }}
            >
              Ghi chú
            </button>

            {editingNoteId === item.id && (
              <div style={{ marginTop: 8 }}>
                <textarea
                  value={notes[item.id] || ""}
                  onChange={(e) => setNotes({ ...notes, [item.id]: e.target.value })}
                  rows={3}
                  style={{ width: "100%" }}
                />
                <div>
                  <button onClick={() => handleNoteSave(item.id)}>Lưu</button>
                  <button onClick={() => setEditingNoteId(null)}>Hủy</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReadingList;
