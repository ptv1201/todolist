import { useEffect, useState } from "react";
import todoService from "../services/todoService";
import "../CSS/TodoList.css";
import type Todo from "../types/todo";

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    const data = await todoService.getTodos();
    setTodos(data);
  }

  async function handleAdd() {
    if (!newTodo.trim()) return;
    await todoService.addTodo(newTodo);
    setNewTodo("");
    loadTodos();
  }

  async function handleToggle(id: number) {
    await todoService.toggleTodo(id);
    loadTodos();
  }

  async function handleDelete(id: number) {
    await todoService.deleteTodo(id);
    loadTodos();
  }

  async function handleUpdate(id: number) {
    if (!editText.trim()) return;
    await todoService.updateTodo(id, editText);
    setEditId(null);
    setEditText("");
    loadTodos();
  }

  async function handlePushUp(id: number) {
    await todoService.pushTodoUp(id);
    loadTodos();
  }

  async function handlePushDown(id: number) {
    await todoService.pushTodoDown(id);
    loadTodos();
  }

  return (
    <div className="todoContainer">
      <div className="todoForm">
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Thêm công việc"
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <div className="todos">
        {todos.map((todo) => (
          <div className="items" key={todo.id}>
            {editId === todo.id ? (
              <div className="editText">
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleUpdate(todo.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <span
                  className={todo.completed ? "completed" : ""}
                  onClick={() => handleToggle(todo.id)}
                >
                  {todo.text}
                </span>
                <div className="editBtn">
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.text);
                    }}
                  >
                    Sửa
                  </button>
                  <button onClick={() => handlePushUp(todo.id)}>↑</button>
                  <button onClick={() => handlePushDown(todo.id)}>↓</button>
                  <button onClick={() => handleDelete(todo.id)}>Xóa</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
