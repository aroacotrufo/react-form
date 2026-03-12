import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

const initialTask = ['Primo', 'Secondo', 'Contorno', 'Dessert']

function App() {
  const [newTask, setNewTask] = useState('')
  const [task, setTask] = useState(initialTask)

  function handleSubmit(e) {
    e.preventDefault()
    console.log(newTask)
    setTask([newTask, ...task])
    console.log(task)
  }

  return (
    <>
      <div className="container">
        <h1>Menu</h1>
        <div className='card p-3'>
          <form onSubmit={handleSubmit}>
            <div className='d-flex gap-1'>
              <input className='form-control'
                type="text"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="Aggiungi task qui" />
              <button className='btn btn-dark' type="submit">Invia</button>

            </div>
          </form>

          <ul className="list-group mt-3">
            {task.map((task, index) => (
              <li className="list-group-item d-flex-justify-content-between align-items-center"
                key={index + '-' + task.replaceAll('', '-').toLowerCase()} >
                {task}

              </li>
            ))}
          </ul>



        </div>





      </div >
    </>
  )
}

export default App
