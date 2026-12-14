const { performance } = require("node:perf_hooks");

function blockFor(milliseconds) {
  const start = performance.now();
  while (performance.now() - start < milliseconds) {
    // Deliberately occupy the JavaScript thread for this demonstration.
  }
}

console.log("1. Scheduling a timer for the next event-loop turn...");
const scheduledAt = performance.now();

setTimeout(() => {
  const delay = Math.round(performance.now() - scheduledAt);
  console.log(`2. Timer callback finally ran after about ${delay} ms.`);
}, 0);

console.log("3. Starting a synchronous task that blocks JavaScript...");
blockFor(350);
console.log("4. Synchronous task finished; the event loop can continue.");

setTimeout(() => {
  console.log("5. A later timer also runs when the thread is available.");
}, 0);

console.log("\nNow compare this with asynchronous work:");
setTimeout(() => {
  console.log("6. This callback runs without a long synchronous loop ahead of it.");
}, 0);
console.log("7. This line runs immediately; scheduling async work did not block it.");
