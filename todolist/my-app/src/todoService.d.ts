import type TodoTypes from "./todo";
declare const TodoService: {
    getTodos: () => TodoTypes[];
    addTodos: (text: string) => TodoTypes;
    updateTodos: (todo: TodoTypes) => TodoTypes;
    toggleCompleted: (id: number) => TodoTypes;
    deleteTodos: (id: number) => void;
};
export default TodoService;
//# sourceMappingURL=todoService.d.ts.map