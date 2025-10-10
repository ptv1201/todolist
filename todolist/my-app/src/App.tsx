import { useState } from "react";
import { FaPen, FaBookOpen, FaClipboardList } from "react-icons/fa";
import TodoList from "./components/todoList";
import ReadingList from "./components/readingList";
import "./CSS/App.css";

function App() {
  const [activeTab, setActiveTab] = useState<"todo" | "reading">("todo");

  return (
    <div className="App">
      {/* Header */}
      <div className="header">
        <div className="logoside">
          <FaPen />
          <h1>Quản lý cá nhân</h1>
          <FaClipboardList />
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "todo" ? "active" : ""}
          onClick={() => setActiveTab("todo")}
        >
          <FaClipboardList /> To do List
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

export default App;
