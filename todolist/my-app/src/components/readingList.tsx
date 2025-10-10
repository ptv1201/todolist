import { useState } from "react";
import ReadingService from "../readingService";
import type ReadingType from "../reading";
import { RiDeleteBin5Fill } from "react-icons/ri";

function ReadingList() {
  const [items, setItems] = useState<ReadingType[]>(ReadingService.getAll());
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  const handleAdd = () => {
    if (name.trim() && link.trim()) {
      const newItem = ReadingService.add(name, link);
      setItems(prev => [...prev, newItem]);
      setName("");
      setLink("");
    }
  };

  const handleDelete = (id: number) => {
    ReadingService.delete(id);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const handleStatus = (id: number) => {
    const updated = ReadingService.nextStatus(id);
    setItems(prev =>
      prev.map(i => (i.id === id ? updated : i))
    );
  };

  return (
    <div className="readingContainer">
      <h2>📚 Reading List</h2>
      <div className="inputForm">
        <input
          type="text"
          placeholder="Tên tài liệu"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Đường link PDF"
          value={link}
          onChange={e => setLink(e.target.value)}
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <div className="readingItems">
        {items.map(i => (
          <div key={i.id} className="readingItem">
            <a href={i.link} target="_blank" rel="noreferrer">
              {i.name}
            </a>
            <span onClick={() => handleStatus(i.id)} style={{ cursor: "pointer" }}>
              {i.status}
            </span>
            <button onClick={() => handleDelete(i.id)}>
              <RiDeleteBin5Fill />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReadingList;
