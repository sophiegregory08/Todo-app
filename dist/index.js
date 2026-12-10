console.clear;
console.log("Soph's Awesome Todo List");
import { TodoItem } from "./todoItem.js";
import { TodoList } from "./todoList.js";
let todos = [
    new TodoItem(1, "Learn TypeScript"), new TodoItem(2, "Play Sun Haven"), new TodoItem(3, "Create Pixel Art for Game"), new TodoItem(4, "Finish Loki", true)
];
let collection = new TodoList("Soph", todos);
console.clear();
console.log(`${collection.userName}'s Todo List`);
collection.getTodoItems(true).forEach(item => item.printDetails());
//# sourceMappingURL=index.js.map