import { useState } from 'react'
import './App.css'

export function App() {
  const [count, setCount] = useState(0);

  function reset() {
    setCount(0);
  }

  return (
    <div className='box'>
      <h1>{count}</h1>

      <Inc count={count} setCount={setCount} />
      <Dec count={count} setCount={setCount} />

      <button className='reset-btn' onClick={reset}>Reset</button>
    </div>
  )
}

function Inc({ count, setCount }) {
  function InClick() {
    if(count<20){
          setCount(count + 1);
    }
  }
  return (
    <button  className="plus" onClick={InClick}>+</button>
  )
}

function Dec({ count, setCount }) {
  function DecClick() {
    if(count>0){
          setCount(count - 1);
    }
  }
  return (
    <button onClick={DecClick}>-</button>
  )
}

