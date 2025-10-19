import { useEffect, useState } from "react";
import ReadingService from "../services/readingService";
import type Reading from "../types/reading";
import "../CSS/ReadingList.css";

function ReadingList() {
  const [items, setItems] = useState<Reading[]>([]);
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [search, setSearch] = useState("");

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

  async function handleToggle(id: number) {
    await ReadingService.toggleStatus(id);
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
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm tài liệu"
        />
        <button onClick={loadReadings}>Tìm</button>
      </div>

      <div className="readingItems">
        {items.map((item) => (
          <div key={item.id} className="readingItem">
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
            <span onClick={() => handleToggle(item.id)}>{item.status}</span>
            <button onClick={() => handleDelete(item.id)}>Xóa</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReadingList;
