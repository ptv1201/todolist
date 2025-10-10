import { FaPen, FaClipboardList } from "react-icons/fa";
import TodoList from "./components/todoList";
import ReadingList from "./components/readingList";
import "./CSS/App.css";

function App() {
  return (
    <div className="App">
      <div className="header">
        <div className="logoside">
          <FaPen />
          <h1>What to do</h1>
          <FaClipboardList />
        </div>
      </div>
      <TodoList />
      <ReadingList />
    </div>
  );
}

export default App;
