/**
 * Node.js Event Loop Demonstration
 *
 * This script demonstrates the order of execution for:
 * - process.nextTick()
 * - setImmediate()
 * - setTimeout(fn, 0)
 *
 * It also includes a CPU-intensive operation (Fibonacci calculation)
 * to highlight how blocking code affects the event loop.
 */

console.log('1. Script Start');

/**
 * Simulates a CPU-intensive operation using a recursive Fibonacci calculation.
 * This function is blocking and will prevent other tasks from running until it completes.
 * @param {number} n The number to calculate Fibonacci for.
 * @returns {number} The nth Fibonacci number.
 */
function fibonacci(n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// --- Demonstrating setTimeout(fn, 0) ---
// setTimeout with a 0ms delay is placed in the timers phase.
// It will run after process.nextTick callbacks and I/O polling,
// but before setImmediate.
setTimeout(() => {
    console.log('4. setTimeout callback executed (0ms delay)');
});

// --- Demonstrating process.nextTick() ---
// process.nextTick callbacks are executed immediately after the current operation
// completes, before the event loop proceeds to the next phase.
process.nextTick(() => {
    console.log('2. process.nextTick callback executed');
    const result = fibonacci(40);
    console.log(`2a. Fibonacci(40) result: ${result}`);
},1000);

// --- Demonstrating setImmediate() ---
// setImmediate callbacks are placed in the check phase, which runs after
// I/O polling and timers.
setImmediate(() => {
    console.log('5. setImmediate callback executed');
});

// --- CPU-intensive operation ---
// This blocking operation will run synchronously and block the event loop
// until it completes. Any queued microtasks (like process.nextTick) will run
// immediately after this block.
console.log('3. Starting CPU-intensive Fibonacci calculation...');
const result = fibonacci(40); // Adjust this number for more or less intensity
console.log(`3a. Fibonacci(40) result: ${result}`);
console.log('3b. CPU-intensive operation finished.');

console.log('6. Script End');

/**
 * Expected Output Order (in a typical Node.js environment):
 * 1. Script Start
 * 3. Starting CPU-intensive Fibonacci calculation...
 * 3a. Fibonacci(40) result: [result]
 * 3b. CPU-intensive operation finished.
 * 2. process.nextTick callback executed
 * 6. Script End
 * 4. setTimeout callback executed (0ms delay)
 * 5. setImmediate callback executed
 *
 * Explanation:
 * - "Script Start" and "Script End" are synchronous.
 * - The CPU-intensive Fibonacci calculation is also synchronous and blocking,
 * so it runs entirely before any asynchronous callbacks are processed.
 * - `process.nextTick` callbacks are part of the "microtask queue" and run
 * immediately after the current synchronous code block finishes, before
 * the event loop moves to its next phase (timers, I/O, etc.).
 * - `setTimeout(fn, 0)` is placed in the "timers" phase.
 * - `setImmediate()` is placed in the "check" phase.
 * - In the Node.js event loop, the "timers" phase typically runs before the
 * "check" phase. However, if I/O operations are involved, their order
 * between `setTimeout(0)` and `setImmediate` can sometimes vary.
 * In this simple example without I/O, `setTimeout(0)` will generally
 * execute before `setImmediate`.
 */
