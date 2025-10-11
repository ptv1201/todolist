import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from "react";
import TodoService from "../todoService";
import "../CSS/TodoForm.css";
const TodoForm = ({ setTodos }) => {
    const [newTodoText, setNewTodoText] = useState("");
    const handleAddTodo = () => {
        if (newTodoText.trim()) {
            const newTodo = TodoService.addTodos(newTodoText);
            setTodos(prevTodos => [...prevTodos, newTodo]);
            setNewTodoText("");
        }
    };
    return (_jsxs("div", { className: "inputForm", children: [_jsx("input", { type: "text", value: newTodoText, onChange: (e) => setNewTodoText(e.target.value), autoFocus: true, placeholder: "Th\u00EAm c\u00F4ng vi\u1EC7c" }), _jsx("button", { onClick: handleAddTodo, children: "Th\u00EAm" })] }));
};
export default TodoForm;
//# sourceMappingURL=todoForm.js.map