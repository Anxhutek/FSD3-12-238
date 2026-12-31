import {EventEmitter} from 'events';

const form = new EventEmitter();

form.on("submit", (uname, password) => {
    // never print a real password, only show its length
    console.log(`Form submitted by ${uname} with password ${"*".repeat(password.length)}`);
});

form.emit("submit", "John", "password123");
