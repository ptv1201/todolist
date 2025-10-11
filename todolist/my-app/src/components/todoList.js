import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import TodoService from "../todoService";
import { useState } from "react";
import { FaEdit, FaCheck } from "react-icons/fa";
import { GiCancel } from "react-icons/gi";
import { RiDeleteBin5Fill } from "react-icons/ri";
import TodoForm from "./todoForm";
import "../CSS/TodoList.css";
function todoList() {
    const [todos, setTodos] = useState(TodoService.getTodos());
    const [editingTodoId, setEditingTodoId] = useState(null);
    const [editingTodoText, setEditingTodoText] = useState("");
    //edit todo
    const handleEditStart = (id, text) => {
        setEditingTodoId(id);
        setEditingTodoText(text);
    };
    const handleEditCancel = () => {
        setEditingTodoId(null);
        setEditingTodoText("");
    };
    const handleEditSave = (id) => {
        if (editingTodoText.trim()) {
            const updatedTodo = TodoService.updateTodos({
                id,
                text: editingTodoText,
                completed: false
            });
            setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? updatedTodo : todo));
            handleEditCancel();
        }
    };
    //toggle completed
    const handleToggle = (id) => {
        const updatedTodo = TodoService.toggleCompleted(id);
        setTodos(prevTodos => prevTodos.map(todo => (todo.id === id ? updatedTodo : todo)));
    };
    //delete todo
    const handleDelete = (id) => {
        TodoService.deleteTodos(id);
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };
    return (_jsxs("div", { className: "todoContainer", children: [_jsx("div", { children: _jsx(TodoForm, { setTodos: setTodos }) }), _jsx("div", { className: "todos", children: todos.map(todo => (_jsxs("div", { className: "items", children: [editingTodoId === todo.id ? (_jsxs("div", { className: "editText", children: [_jsx("input", { type: "text", value: editingTodoText, onChange: (e) => setEditingTodoText(e.target.value), autoFocus: true }), _jsx("button", { onClick: () => handleEditSave(todo.id), children: _jsx(FaCheck, {}) }), _jsx("button", { className: "cancelBtn", onClick: handleEditCancel, children: _jsx(GiCancel, {}) })] })) : (_jsxs("div", { className: "editBtn", children: [_jsx("span", { onClick: () => handleToggle(todo.id), style: {
                                        textDecoration: todo.completed ? "line-through" : "none",
                                        cursor: "pointer"
                                    }, children: todo.text }), _jsx("button", { onClick: () => handleEditStart(todo.id, todo.text), children: _jsx(FaEdit, {}) })] })), _jsx("button", { onClick: () => handleDelete(todo.id), children: _jsx(RiDeleteBin5Fill, {}) })] }, todo.id))) })] }));
}
export default todoList;
//# sourceMappingURL=todoList.js.map