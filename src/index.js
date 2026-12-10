"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.clear;
console.log("Soph's Awesome Todo List");
const todoItem_1 = require("./todoItem");
const todoList_1 = require("./todoList");
let todos = [
    new todoItem_1.TodoItem(1, "Learn TypeScript"), new todoItem_1.TodoItem(2, "Play Sun Haven"), new todoItem_1.TodoItem(3, "Create Pixel Art for Game"), new todoItem_1.TodoItem(4, "Finish Loki", true)
];
let collection = new todoList_1.TodoList("Soph", todos);
console.clear();
console.log(`${collection.userName}'s Todo List`);
collection.getTodoItems(true).forEach(item => item.printDetails());
//# sourceMappingURL=index.js.map