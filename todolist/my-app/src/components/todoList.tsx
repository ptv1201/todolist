import type TodoTypes from "../todo";
import TodoService from "../todoService";
import { useState } from "react";
import { FaEdit, FaCheck } from "react-icons/fa";
import { GiCancel } from "react-icons/gi";
import { RiDeleteBin5Fill } from "react-icons/ri";
import TodoForm from "./todoForm";
import "../CSS/TodoList.css"

function todoList() {
    const [todos, setTodos] = useState<TodoTypes[]>(TodoService.getTodos());
    const [editingTodoId, setEditingTodoId] = useState<Number | null>(null);
    const [editingTodoText, setEditingTodoText] = useState<string>("");


    //edit todo
    const handleEditStart = (id: number, text: string) => {
        setEditingTodoId(id);
        setEditingTodoText(text);
    }
    const handleEditCancel = () => {
        setEditingTodoId(null);
        setEditingTodoText("");
    }
    const handleEditSave = (id: number) => {
        if (editingTodoText.trim()) {
            const updatedTodo = TodoService.updateTodos({
                id,
                text: editingTodoText,
                completed: false
            })
            setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? updatedTodo : todo));
            handleEditCancel();
        }
    }
    //toggle completed
    const handleToggle = (id: number) => {
        const updatedTodo = TodoService.toggleCompleted(id);
        setTodos(prevTodos =>
            prevTodos.map(todo => (todo.id === id ? updatedTodo : todo))
        );
    };

    //delete todo
    const handleDelete = (id: number) => {
        TodoService.deleteTodos(id);
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }
    return (
        <div className="todoContainer">
            <div>
                <TodoForm setTodos={setTodos} />
            </div>
            <div className="todos">
                {todos.map(todo => (
                    <div key={todo.id} className="items">
                        {editingTodoId === todo.id ? (
                            <div className="editText">
                                <input
                                    type="text"
                                    value={editingTodoText}
                                    onChange={(e) => setEditingTodoText(e.target.value)}
                                    autoFocus
                                />
                                <button onClick={() => handleEditSave(todo.id)}>
                                    <FaCheck />
                                </button>
                                <button className="cancelBtn" onClick={handleEditCancel}>
                                    <GiCancel />
                                </button>
                            </div>
                        ) : (
                            <div className="editBtn">
                                <span
                                    onClick={() => handleToggle(todo.id)}
                                    style={{
                                        textDecoration: todo.completed ? "line-through" : "none",
                                        cursor: "pointer"
                                    }}
                                >
                                    {todo.text}
                                </span>

                                <button onClick={() => handleEditStart(todo.id, todo.text)}>
                                    <FaEdit />
                                </button>
                            </div>
                        )}
                        <button onClick={() => handleDelete(todo.id)}>
                            <RiDeleteBin5Fill />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default todoList
