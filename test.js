 const assert = require("assert");
const PersistentPriorityQueue = require("./module");

const queue = new PersistentPriorityQueue();

// Start with a clean queue
queue.queue = [];
queue.save();
queue.rebuildHeaps();

console.log("Running Persistent Priority Queue tests...\n");

// --------------------------------------------------
// Test 1: is_empty()
// --------------------------------------------------

assert.strictEqual(
    queue.is_empty(),
    true,
    "Queue should initially be empty"
);

console.log("✓ is_empty() passed");

// --------------------------------------------------
// Test 2: insert()
// --------------------------------------------------

const task1 = queue.insert("Fix login bug", 5);
const task2 = queue.insert("Server down", 1);
const task3 = queue.insert("Update UI", 8);
const task4 = queue.insert("Database issue", 3);

assert.strictEqual(queue.queue.length, 4);

console.log("✓ insert() passed");

// --------------------------------------------------
// Test 3: peek()
// --------------------------------------------------

const peeked = queue.peek();

assert.strictEqual(peeked.id, task2.id);
assert.strictEqual(peeked.priority, 1);

console.log("✓ peek() passed");

// --------------------------------------------------
// Test 4: update()
// --------------------------------------------------

const updated = queue.update(task1.id, 2);

assert.strictEqual(updated.priority, 2);
assert.strictEqual(queue.peek().id, task2.id);

console.log("✓ update() passed");

// --------------------------------------------------
// Test 5: extract_min()
// --------------------------------------------------

const minItem = queue.extract_min();

assert.strictEqual(minItem.id, task2.id);
assert.strictEqual(minItem.priority, 1);

console.log("✓ extract_min() passed");

// --------------------------------------------------
// Test 6: extract_max()
// --------------------------------------------------

const maxItem = queue.extract_max();

assert.strictEqual(maxItem.id, task3.id);
assert.strictEqual(maxItem.priority, 8);

console.log("✓ extract_max() passed");

// --------------------------------------------------
// Test 7: delete()
// --------------------------------------------------

const deletedItem = queue.delete(task4.id);

assert.strictEqual(deletedItem.id, task4.id);
assert.strictEqual(queue.queue.length, 1);

console.log("✓ delete() passed");

// --------------------------------------------------
// Test 8: Persistence
// --------------------------------------------------

const remainingItem = queue.queue[0];

const newQueue = new PersistentPriorityQueue();

assert.strictEqual(newQueue.queue.length, 1);
assert.strictEqual(newQueue.queue[0].id, remainingItem.id);
assert.strictEqual(newQueue.queue[0].value, remainingItem.value);
assert.strictEqual(newQueue.queue[0].priority, remainingItem.priority);

console.log("✓ persistence passed");

// --------------------------------------------------
// Test 9: Empty queue operations
// --------------------------------------------------

newQueue.delete(remainingItem.id);

assert.strictEqual(newQueue.is_empty(), true);
assert.strictEqual(newQueue.peek(), null);
assert.strictEqual(newQueue.extract_min(), null);
assert.strictEqual(newQueue.extract_max(), null);

console.log("✓ empty queue handling passed");

console.log("\n=================================");
console.log("ALL TESTS PASSED ✓");
console.log("=================================");