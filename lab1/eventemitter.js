import { EventEmitter } from "node:events";

const login = (name) => {
    console.log(`${name} logged in`);
};

const start = () => {
    console.log("System starts");
};

const working = (name) => {
    console.log(`${name} add items to cart `);
};

const checkout = (name) => {
    console.log(`${name} logged out`);
};

const task =  new EventEmitter();

// one event can have many listeners, they run in the order they were added
task.on("greet", start);
task.on("greet", login);
task.on("greet", working);
task.on("exit", checkout);

// node eventemitter.js greet anshu  -> triggers only "greet"
// node eventemitter.js exit anshu   -> triggers only "exit"
// node eventemitter.js              -> triggers both
const [eventName, name = "anshu"] = process.argv.slice(2);

if (!eventName) {
    task.emit("greet", name);
    task.emit("exit", name);
} else if (!task.emit(eventName, name)) {
    // emit() returns false when no listener is registered
    console.log(`No listener for "${eventName}". Use greet or exit`);
}
