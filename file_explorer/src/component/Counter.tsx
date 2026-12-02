import { useState } from "react"


const Counter = () => {
    const [counter,setCounter] = useState(0);
  return (
    <div>Counter - {counter} <button onClick={() => setCounter((prev) => prev + 1)}>Increment</button></div>
  )
}

export default Counter