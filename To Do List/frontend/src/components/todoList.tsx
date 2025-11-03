// src/components/todoList.tsx
import { useEffect, useState } from "react";
import todoService from "../services/todoService";
import type Todo from "../types/todo";
import "../css/App.css";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function SortableItem({ todo, onToggle, onDelete, onUpdate}: any) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [editText, setEditText] = useState(todo.text);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <div ref={setNodeRef} style={style} className="items">
      {isEditing ? (
        <div className="editText">
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            autoFocus
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          <span
            className={todo.completed ? "completed" : ""}
            onClick={() => onToggle(todo.id)}
          >
            {todo.text}
          </span>

          <div className="editBtn">
            <button onClick={() => setIsEditing(true)}>Sửa</button>
            <button onClick={() => onDelete(todo.id)}>Xóa</button>
          </div>
          {/* vùng kéo thả */}
          <div className="dragHandle" {...listeners} {...attributes}>
            ⬍
          </div>
        </>
      )}
    </div>
  );
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    const data = await todoService.getTodos();
    setTodos(data);
  }

  async function handleAdd(e?: React.FormEvent) {
    if (e) e.preventDefault();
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

  async function handleUpdate(id: number, text: string) {
    await todoService.updateTodo(id, text);
    loadTodos();
  }

 async function handleDragEnd(event: any) {
    const { active, over } = event;
    if (active.id !== over.id) {
      setTodos((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);

        // TÍNH POSITION MỚI (cao hơn = trên cùng, do orderBy desc)
        const positions = newItems.map((item, index) => ({
          id: item.id,
          position: newItems.length - index,  // Ví dụ: 3 items → positions: 3,2,1
        }));

        // LƯU VÀO DB NGAY
        todoService.updatePositions(positions);

        return newItems;
      });
    }
  }

  return (
    <div className="todoContainer">
      <form onSubmit={handleAdd} className="todoForm">
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Thêm công việc"
        />
        <button type="submit">Thêm</button>
      </form>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={todos.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          <div className="todos">
            {todos.map((todo) => (
              <SortableItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}