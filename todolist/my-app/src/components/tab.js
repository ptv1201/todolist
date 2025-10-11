import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import TodoList from "./todoList";
import ReadingList from "./readingList";
import { FaClipboardList, FaBookOpen } from "react-icons/fa";
import "../CSS/Tab.css";
function Tabs() {
    const [activeTab, setActiveTab] = useState("todo");
    return (_jsxs("div", { className: "tabsContainer", children: [_jsxs("div", { className: "tabs", children: [_jsxs("button", { className: activeTab === "todo" ? "active" : "", onClick: () => setActiveTab("todo"), children: [_jsx(FaClipboardList, {}), " To-do List"] }), _jsxs("button", { className: activeTab === "reading" ? "active" : "", onClick: () => setActiveTab("reading"), children: [_jsx(FaBookOpen, {}), " Reading List"] })] }), _jsx("div", { className: "tabContent", children: activeTab === "todo" ? _jsx(TodoList, {}) : _jsx(ReadingList, {}) })] }));
}
export default Tabs;
//# sourceMappingURL=tab.js.map