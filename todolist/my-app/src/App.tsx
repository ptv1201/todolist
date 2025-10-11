import { FaPen, FaClipboardList } from "react-icons/fa";
import Tabs from "./components/tab";
import "./CSS/App.css";

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="logoside">
          <FaPen />
          <h1>Productivity Hub</h1>
          <FaClipboardList />
        </div>
      </header>

      {/* Tabs hiển thị hai list */}
      <Tabs />
    </div>
  );
}

export default App;
