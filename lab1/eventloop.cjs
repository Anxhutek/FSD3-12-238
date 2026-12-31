// Visualize the event loop
// Guess the order first, then run: node eventloop.cjs
//
//  synchronous code
//        |
//  process.nextTick queue      (runs before anything else)
//        |
//  Promise queue
//        |
//  +--> timers  (setTimeout) --> poll (file/network I/O) --> check (setImmediate) --+
//  |                                                                                |
//  +--------------------------------------------------------------------------------+

const { readFile } = require("fs");

let step = 1;
const log = (phase, msg) =>
  console.log(`${String(step++).padStart(2)}. [${phase.padEnd(8)}] ${msg}`);

log("sync", "program starts");

setTimeout(() => log("timers", "setTimeout 0ms"), 0);
setImmediate(() => log("check", "setImmediate"));
Promise.resolve().then(() => log("promise", "Promise.then"));
process.nextTick(() => log("nextTick", "process.nextTick"));

log("sync", "program ends, now the event loop takes over");

// Outside an I/O callback, setTimeout 0 and setImmediate can run in any order.
// Inside an I/O callback setImmediate always runs first,
// because the check phase comes just after the poll phase.
setTimeout(() => {
  readFile(__filename, () => {
    log("poll", "file read finished");
    setTimeout(() => log("timers", "setTimeout inside I/O"), 0);
    setImmediate(() => log("check", "setImmediate inside I/O"));
    process.nextTick(() => log("nextTick", "process.nextTick inside I/O"));
  });
}, 50);
