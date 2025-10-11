const LOCAL_STORAGE_KEY = "todos";
const TodoService = {
    //get todo
    getTodos: () => {
        const todos = localStorage.getItem(LOCAL_STORAGE_KEY);
        return todos ? JSON.parse(todos) : [];
    },
    //add todo
    addTodos: (text) => {
        const todos = TodoService.getTodos();
        const newTodo = {
            id: todos.length + 1,
            text,
            completed: false
        };
        const updatedTodos = [...todos, newTodo];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
        return newTodo;
    },
    //update todo
    updateTodos: (todo) => {
        const todos = TodoService.getTodos();
        const updateTodos = todos.map(t => t.id === todo.id ? todo : t);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
        return todo;
    },
    //toggle completed
    toggleCompleted: (id) => {
        const todos = TodoService.getTodos();
        const updatedTodos = todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
        return updatedTodos.find(todo => todo.id === id);
    },
    //delete todo
    deleteTodos: (id) => {
        const todos = TodoService.getTodos();
        const updateTodos = todos.filter(t => t.id !== id);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
    }
};
export default TodoService;
//# sourceMappingURL=todoService.js.map