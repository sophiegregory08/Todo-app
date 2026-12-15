import { TodoItem } from "./todoItem.js";
import { TodoList } from "./todoList.js";
let todos = [
    new TodoItem(1, "Learn TypeScript"), new TodoItem(2, "Play Sun Haven"), new TodoItem(3, "Create Pixel Art for Game"), new TodoItem(4, "Finish Loki", true)
];
let list = new TodoList("Jonathan", todos);
console.clear();
console.log(`${list.userName}'s Todo List ` + `(${list.getItemCounts().incomplete} items to do)`);
list.getTodoItems(true).forEach(item => item.printDetails());
//# sourceMappingURL=index.js.map