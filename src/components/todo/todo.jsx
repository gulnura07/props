import React, { useState } from 'react'
import "../todo/todo.css"

const Todo = () => {
    const [inputVelue, setInputVelue] = useState('')
    const [todo, setTodo] = useState([])

    const addTodo = () => {
        let newTodo ={
        id: 1,
        name: inputVelue
        };
     setTodo([...todo,newTodo])
    };
  return (
    <>
    <div className='todo'>
        <input type="text" onChange={(e) => setInputVelue(e.target.value)} />
        <button onClick={() => addTodo()}>add</button>
        <div>
        {
          todo.map((el) => el.name)
        }
        </div>
    </div>
    </>
  )
}

export default Todo