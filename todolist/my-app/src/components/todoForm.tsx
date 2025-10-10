import React, { useState } from "react";
import TodoService from "../todoService";
import type TodoTypes from "../todo";
import "../CSS/TodoForm.css"
interface PropsTypes {
    setTodos: React.Dispatch<React.SetStateAction<TodoTypes[]>>;
}
const TodoForm: React.FC<PropsTypes> = ({ setTodos }) => {
    const [newTodoText, setNewTodoText] = useState<string>("");
    const handleAddTodo = () => {
        if (newTodoText.trim()) {
            const newTodo = TodoService.addTodos(newTodoText);
            setTodos(prevTodos => [...prevTodos, newTodo]);
            setNewTodoText("");
        }
    }
    return(
    <div className="inputForm">
        <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            autoFocus
            placeholder="Thêm công việc"
        />
        <button onClick={handleAddTodo}>Thêm</button>
    </div>
    )
};
export default TodoForm;