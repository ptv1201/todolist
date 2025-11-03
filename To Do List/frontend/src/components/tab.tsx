// src/components/tab.tsx
import { useState } from "react";
import TodoList from "./todoList";
import ReadingList from "./readingList";
import userService from "../services/userService";
import "../css/App.css";
import type User from "../types/user";

interface TabsProps {
  user: User;
  onLogout: () => void;
}

function Tabs({ user, onLogout }: TabsProps) {
  const [tab, setTab] = useState<"todo" | "reading">("todo");

  const handleLogout = async () => {
    try {
      await userService.logout();
      onLogout();
    } catch {
      alert("Logout failed");
    }
  };

  return (
    <div className="tabsContainer">
      <div className="user-info">
        <span>Xin chào, {user.username}</span>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="tabs">
        <button
          className={tab === "todo" ? "active" : ""}
          onClick={() => setTab("todo")}>
          To do List
        </button>
        <button
          className={tab === "reading" ? "active" : ""}
          onClick={() => setTab("reading")}>
          Reading List
        </button>
      </div>

      <div>
        {tab === "todo" ? <TodoList /> : <ReadingList />}
      </div>
    </div>
  );
}

export default Tabs;