import { useState } from 'react'
import './App.css'

function App() {
  return (
    <>
      <div>
        <Counter />
      </div>
    </>
  )
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);
  console.log(count)
  function handleReset() {
    setStep(1);
    setCount(0);
  }
  return (
    <div>
      <div>
        <h1>Date Counter</h1>
        <input type='range' min='0' max='10' value={step} onChange={(e) => setStep(Number(e.target.value))} />
        <span>Step: {step}</span>
      </div>
      <div>
        <button onClick={() => setCount(count - step)}>-</button>
        <input type='text' value={count} onChange={(e) => setCount(Number(e.target.value))} />
        <button onClick={() => setCount(count + step)}>+</button>
      </div>
      <span>
        {
          count == 0 ? `today is ` : count > 0 ? `${count} days from today is ` : `${count} days ago was `
        }
        {date.toDateString()}
      </span>
      {(count != 0 || step !== 1) && (
        <div>
          <button onClick={handleReset}>reset</button>
        </div>)
      }
    </div>
  )
}


export default App
