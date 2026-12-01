import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const handleAddTask = () => {
    const trimmedTask = task.trim()

    if (!trimmedTask) return

    setTasks((prevTasks) => [...prevTasks, trimmedTask])
    setTask("")
  }

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Task Manager</h1>
        </div>
        <div className="add-task">
          <input
            type="text"
            placeholder="+ Add a new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask()
            }}
          />
          <button
            type="button"
            className="counter"
            onClick={handleAddTask}
          >
            Add Task
          </button>
        </div>
        {tasks.length > 0 && (
          <ul>
            {tasks.map((taskItem, index) => (
              <li key={`${taskItem}-${index}`}>{taskItem}</li>
            ))}
          </ul>
        )}
     </section>


    </>
  )
}

export default App
