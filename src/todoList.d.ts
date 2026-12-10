import { TodoItem } from "./todoItem";
export declare class TodoList {
    userName: string;
    todoItems: TodoItem[];
    private nextId;
    private itemMap;
    constructor(userName: string, todoItems?: TodoItem[]);
    addTodo(task: string): number;
    getTodoById(id: number): TodoItem;
    getTodoItems(includeComplete: boolean): TodoItem[];
    markComplete(id: number, complete: boolean): void;
}
//# sourceMappingURL=todoList.d.ts.map