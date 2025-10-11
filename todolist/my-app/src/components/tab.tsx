import { useState } from "react";
import TodoList from "./todoList";
import ReadingList from "./readingList";
import { FaClipboardList, FaBookOpen } from "react-icons/fa";
import "../CSS/Tab.css";

function Tabs() {
  const [activeTab, setActiveTab] = useState<"todo" | "reading">("todo");

  return (
    <div className="tabsContainer">
      {/* Buttons */}
      <div className="tabs">
        <button
          className={activeTab === "todo" ? "active" : ""}
          onClick={() => setActiveTab("todo")}
        >
          <FaClipboardList /> To-do List
        </button>
        <button
          className={activeTab === "reading" ? "active" : ""}
          onClick={() => setActiveTab("reading")}
        >
          <FaBookOpen /> Reading List
        </button>
      </div>

      {/* Tab content */}
      <div className="tabContent">
        {activeTab === "todo" ? <TodoList /> : <ReadingList />}
      </div>
    </div>
  );
}

export default Tabs;
