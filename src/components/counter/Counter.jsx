import React, { useState } from 'react'

const Counter = () => {
  const[counter, setCounter] = useState(1);

  return (
    <div>
      <counter>
    <button onClick={() => setCounter(counter + 1)}>+</button>
    <h2>{counter}</h2>
    <button onClick={() => setCounter(counter > 1 ? counter - 1 : counter)}>-</button>
    </counter>
    </div>
  )
}

export default Counter