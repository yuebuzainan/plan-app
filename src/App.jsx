import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: '学习 React 基础', status: 'todo' },
    { id: 2, title: '设计计划面板页面', status: 'doing' },
    { id: 3, title: '部署到 GitHub Pages', status: 'done' }
  ])

  const [inputValue, setInputValue] = useState('')

  function addTask() {
    if (!inputValue.trim()) return

    const newTask = {
      id: Date.now(),
      title: inputValue,
      status: 'todo'
    }

    setTasks([...tasks, newTask])
    setInputValue('')
  }

  function changeStatus(id, status) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    )
  }

  const columns = [
    { key: 'todo', title: '待开始' },
    { key: 'doing', title: '进行中' },
    { key: 'done', title: '已完成' }
  ]

  return (
    <div className="app">
      <h1>计划面板 Demo</h1>

      <div className="add-area">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入一个新任务"
        />
        <button onClick={addTask}>添加</button>
      </div>

      <div className="board">
        {columns.map((column) => (
          <div className="column" key={column.key}>
            <h2>{column.title}</h2>

            {tasks
              .filter((task) => task.status === column.key)
              .map((task) => (
                <div className="card" key={task.id}>
                  <p>{task.title}</p>

                  <div className="actions">
                    <button onClick={() => changeStatus(task.id, 'todo')}>
                      待开始
                    </button>
                    <button onClick={() => changeStatus(task.id, 'doing')}>
                      进行中
                    </button>
                    <button onClick={() => changeStatus(task.id, 'done')}>
                      已完成
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App