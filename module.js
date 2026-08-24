 const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

class PersistentPriorityQueue {
    constructor() {
        this.filePath = path.join(__dirname, "data.json");

        this.queue = this.load();

        this.rebuildHeaps();
    }

    // -----------------------------
    // Persistence
    // -----------------------------

    load() {
        if (!fs.existsSync(this.filePath)) {
            return [];
        }

        try {
            const data = fs.readFileSync(this.filePath, "utf-8");

            if (!data.trim()) {
                return [];
            }

            const parsedData = JSON.parse(data);

            if (!Array.isArray(parsedData)) {
                throw new Error("data.json must contain an array.");
            }

            return parsedData;
        } catch (error) {
            throw new Error(`Failed to load queue: ${error.message}`);
        }
    }

    save() {
        fs.writeFileSync(
            this.filePath,
            JSON.stringify(this.queue, null, 2)
        );
    }

    // -----------------------------
    // Heap Management
    // -----------------------------

    rebuildHeaps() {
        this.minHeap = [...this.queue];
        this.maxHeap = [...this.queue];

        this.buildMinHeap();
        this.buildMaxHeap();
    }

    // -----------------------------
    // Min Heap
    // -----------------------------

    buildMinHeap() {
        for (let i = Math.floor(this.minHeap.length / 2) - 1; i >= 0; i--) {
            this.minHeapify(i);
        }
    }

    minHeapify(index) {
        const left = 2 * index + 1;
        const right = 2 * index + 2;

        let smallest = index;

        if (
            left < this.minHeap.length &&
            this.minHeap[left].priority < this.minHeap[smallest].priority
        ) {
            smallest = left;
        }

        if (
            right < this.minHeap.length &&
            this.minHeap[right].priority < this.minHeap[smallest].priority
        ) {
            smallest = right;
        }

        if (smallest !== index) {
            [this.minHeap[index], this.minHeap[smallest]] = [
                this.minHeap[smallest],
                this.minHeap[index]
            ];

            this.minHeapify(smallest);
        }
    }

    // -----------------------------
    // Max Heap
    // -----------------------------

    buildMaxHeap() {
        for (let i = Math.floor(this.maxHeap.length / 2) - 1; i >= 0; i--) {
            this.maxHeapify(i);
        }
    }

    maxHeapify(index) {
        const left = 2 * index + 1;
        const right = 2 * index + 2;

        let largest = index;

        if (
            left < this.maxHeap.length &&
            this.maxHeap[left].priority > this.maxHeap[largest].priority
        ) {
            largest = left;
        }

        if (
            right < this.maxHeap.length &&
            this.maxHeap[right].priority > this.maxHeap[largest].priority
        ) {
            largest = right;
        }

        if (largest !== index) {
            [this.maxHeap[index], this.maxHeap[largest]] = [
                this.maxHeap[largest],
                this.maxHeap[index]
            ];

            this.maxHeapify(largest);
        }
    }

    // -----------------------------
    // Insert
    // -----------------------------

    insert(value, priority) {
        if (typeof priority !== "number" || !Number.isFinite(priority)) {
            throw new Error("Priority must be a valid number.");
        }

        const item = {
            id: randomUUID(),
            value,
            priority
        };

        this.queue.push(item);

        this.save();
        this.rebuildHeaps();

        return item;
    }

    // -----------------------------
    // Peek
    // -----------------------------

    peek() {
        if (this.is_empty()) {
            return null;
        }

        return this.minHeap[0];
    }

    // -----------------------------
    // Extract Minimum
    // -----------------------------

    extract_min() {
        if (this.is_empty()) {
            return null;
        }

        const minItem = this.minHeap[0];

        this.queue = this.queue.filter(
            item => item.id !== minItem.id
        );

        this.save();
        this.rebuildHeaps();

        return minItem;
    }

    // -----------------------------
    // Extract Maximum
    // -----------------------------

    extract_max() {
        if (this.is_empty()) {
            return null;
        }

        const maxItem = this.maxHeap[0];

        this.queue = this.queue.filter(
            item => item.id !== maxItem.id
        );

        this.save();
        this.rebuildHeaps();

        return maxItem;
    }

    // -----------------------------
    // Update Priority
    // -----------------------------

    update(id, newPriority) {
        if (
            typeof newPriority !== "number" ||
            !Number.isFinite(newPriority)
        ) {
            throw new Error("Priority must be a valid number.");
        }

        const item = this.queue.find(item => item.id === id);

        if (!item) {
            return null;
        }

        item.priority = newPriority;

        this.save();
        this.rebuildHeaps();

        return item;
    }

    // -----------------------------
    // Delete
    // -----------------------------

    delete(id) {
        const index = this.queue.findIndex(
            item => item.id === id
        );

        if (index === -1) {
            return null;
        }

        const deletedItem = this.queue.splice(index, 1)[0];

        this.save();
        this.rebuildHeaps();

        return deletedItem;
    }

    // -----------------------------
    // Is Empty
    // -----------------------------

    is_empty() {
        return this.queue.length === 0;
    }
}

module.exports = PersistentPriorityQueue;