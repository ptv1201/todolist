import { useState } from "react";
import ReadingService from "../readingService";
import type ReadingType from "../reading";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { FaArrowAltCircleRight } from "react-icons/fa";
import ReadingForm from "./readingForm";
import "../CSS/readingList.css";

function ReadingList() {
  const [readings, setReadings] = useState<ReadingType[]>(ReadingService.getAll());

  const handleDelete = (id: number) => {
    ReadingService.delete(id);
    setReadings(prev => prev.filter(r => r.id !== id));
  };

  const handleStatus = (id: number) => {
    const updated = ReadingService.nextStatus(id);
    setReadings(prev =>
      prev.map(r => (r.id === id ? updated : r))
    );
  };

  return (
    <div className="readingContainer">
      <div>
        <ReadingForm setReadings={setReadings} />
      </div>

      <div className="readingItems">
        {readings.map(r => (
          <div key={r.id} className="readingItem">
            <a href={r.link} target="_blank" rel="noreferrer">
              <FaArrowAltCircleRight /> {r.name}
            </a>
            <span onClick={() => handleStatus(r.id)}>{r.status}</span>
            <button onClick={() => handleDelete(r.id)}>
              <RiDeleteBin5Fill />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReadingList;
