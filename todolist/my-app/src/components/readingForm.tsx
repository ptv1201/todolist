import React, { useState } from "react";
import ReadingService from "../readingService";
import type ReadingType from "../reading";
import "../CSS/ReadingForm.css";

interface PropsType {
  setReadings: React.Dispatch<React.SetStateAction<ReadingType[]>>;
}

const ReadingForm: React.FC<PropsType> = ({ setReadings }) => {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  const handleAdd = () => {
    if (name.trim() && link.trim()) {
      const newItem = ReadingService.add(name, link);
      setReadings(prev => [...prev, newItem]);
      setName("");
      setLink("");
    }
  };

  return (
    <div className="readingForm">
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
      <button onClick={handleAdd}>
       Thêm
      </button>
    </div>
  );
};

export default ReadingForm;
