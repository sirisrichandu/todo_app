import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://localhost:5000/getTasks"
    );

    setTasks(res.data);
  };

  const addTask = async () => {

    if (task.trim() === "") return;

    if (editId) {

      await axios.put(
        `http://localhost:5000/editTask/${editId}`,
        {
          text: task
        }
      );

      setEditId(null);

    } else {

      await axios.post(
        "http://localhost:5000/addTask",
        {
          text: task
        }
      );
    }

    setTask("");

    fetchTasks();
  };

  const deleteTask = async (id) => {

    await axios.delete(
      `http://localhost:5000/deleteTask/${id}`
    );

    fetchTasks();
  };

  const toggleTask = async (id) => {

    await axios.put(
      `http://localhost:5000/toggleTask/${id}`
    );

    fetchTasks();
  };

  const editTask = (item) => {

    setTask(item.text);

    setEditId(item._id);

  };

  return (
         <div className="container">

    <h1>Todo App 📝</h1>

    <input
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      placeholder="Enter task"
    />

    <button onClick={addTask}>
      {editId ? "Update" : "Add"}
    </button>

    <div
      style={{
        marginTop:"20px"
      }}
    >

      {tasks.map((item)=>(

        <div
          className="task"
          key={item._id}
        >

          <span
            style={{
              textDecoration:
              item.completed
              ? "line-through"
              : "none"
            }}
          >
            ✅ {item.text}
          </span>

          <button
            onClick={()=>
              toggleTask(item._id)
            }
          >
            Done
          </button>

          <button
            onClick={()=>
              editTask(item)
            }
          >
            Edit
          </button>

          <button
            onClick={()=>
              deleteTask(item._id)
            }
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  </div>
);
}

export default App;
    