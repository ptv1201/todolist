import type TodoTypes from "./todo";

const LOCAL_STORAGE_KEY = "todos";

const TodoService = {
    //get todo
    getTodos: (): TodoTypes[] => {
        const todos = localStorage.getItem(LOCAL_STORAGE_KEY);
        return todos ? JSON.parse(todos) : [];
    },

    //add todo
    addTodos: (text: string): TodoTypes => {
        const todos = TodoService.getTodos();
        const newTodo: TodoTypes = {
            id: todos.length + 1,
            text,
            completed: false
        };
        const updatedTodos = [...todos, newTodo];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
        return newTodo;
    },

    //update todo
    updateTodos: (todo: TodoTypes): TodoTypes => {
        const todos = TodoService.getTodos();
        const updateTodos = todos.map(t => t.id === todo.id ? todo : t);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
        return todo;
    },

    //toggle completed
    toggleCompleted: (id: number): TodoTypes => {
        const todos = TodoService.getTodos();
        const updatedTodos = todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
        return updatedTodos.find(todo => todo.id === id)!;
    },

    //delete todo
    deleteTodos: (id: number): void => {
        const todos = TodoService.getTodos();
        const updateTodos = todos.filter(t => t.id !== id);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
    }
}

export default TodoService;