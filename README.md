 # Persistent Priority Queue

A persistent priority queue implementation using JavaScript and Node.js.

The queue supports the following operations:

- `insert`
- `extract_min`
- `extract_max`
- `peek`
- `update`
- `delete`
- `is_empty`

The state of the queue is persisted in a local JSON file, so the data remains available after the application is restarted.

---

## Project Structure

```text
persistent-priority-queue/
│
├── module.js
├── test.js
├── data.json
└── README.md