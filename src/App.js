import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // ➕ Add Task
  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([
      ...tasks,
      { text: input, done: false }
    ]);

    setInput("");
  };

  // ❌ Delete Task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // ✅ Toggle Done / Not Done
  const toggleTask = (index) => {
    const newTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, done: !task.done };
      }
      return task;
    });

    setTasks(newTasks);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>To-Do App</h1>

        {/* Input Section */}
        <div style={styles.inputBox}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a task..."
            style={styles.input}
          />

          <button onClick={addTask} style={styles.button}>
            Add
          </button>
        </div>

        {/* Task List */}
        <ul style={styles.list}>
          {tasks.map((task, index) => (
            <li key={index} style={styles.item}>
              
              <span
                onClick={() => toggleTask(index)}
                style={{
                  textDecoration: task.done ? "line-through" : "none",
                  cursor: "pointer"
                }}
              >
                {task.text}
              </span>

              <button
                onClick={() => deleteTask(index)}
                style={styles.deleteBtn}
              >
                ✕
              </button>

            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

// 🎨 Styles
const styles = {
  page: {
    backgroundColor: "#f4f6f8",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
  },

  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "350px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
  },

  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 15px",
    backgroundColor: "#4A6CF7",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  list: {
    listStyle: "none",
    padding: 0,
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    backgroundColor: "#f1f3f5",
    padding: "10px",
    borderRadius: "6px",
  },

  deleteBtn: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};