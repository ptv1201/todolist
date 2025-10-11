import { useState } from "react";
import TodoList from "./todoList";
import ReadingList from "./readingList";

function Tabs() {
  const [tab, setTab] = useState<"todo" | "reading">("todo");

  return (
    <div className="tabsContainer">
      <div className="tabs">
        <button
          className={tab === "todo" ? "active" : ""}
          onClick={() => setTab("todo")}
        >
           To-do List
        </button>
        <button
          className={tab === "reading" ? "active" : ""}
          onClick={() => setTab("reading")}
        >
           Reading List
        </button>
      </div>

      {tab === "todo" ? <TodoList /> : <ReadingList />}
    </div>
  );
}

export default Tabs;
