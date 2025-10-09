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
            id: todos.length +1,
            text,
            completed: false
        };
        const updatedTodos = [...todos, newTodo];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
        return newTodo;
    },

    
}

export default TodoService;