import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [newTask, setNewTask] = useState('')
  const task = ['Primo', 'Secondo', 'Contorno', 'Dessert']

  function handleSubmit(e) {
    e.preventDefault()
    console.log(newTask)
  }

  return (
    <>
      <div className="container">
        <h1>Menu</h1>
        <div className='card p-3'>
          <form onSubmit={handleSubmit}>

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
