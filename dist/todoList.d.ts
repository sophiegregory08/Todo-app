import { TodoItem } from "./todoItem.js";
type ItemCounts = {
    total: number;
    incomplete: number;
};
export declare class TodoList {
    userName: string;
    todoItems: TodoItem[];
    private nextId;
    private itemMap;
    constructor(userName: string, todoItems?: TodoItem[]);
    addTodo(task: string): number;
    getTodoById(id: number): TodoItem | undefined;
    getTodoItems(includeComplete: boolean): TodoItem[];
    markComplete(id: number, complete: boolean): void;
    removeComplete(): void;
    getItemCounts(): ItemCounts;
}
export {};
//# sourceMappingURL=todoList.d.ts.map