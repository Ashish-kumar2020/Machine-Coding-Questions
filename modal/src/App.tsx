

import { useState } from 'react'
import './App.css'
import Modal from './components/Modal'

function App() {
  const [isModalOpen,setisModalOpen] = useState(false);

  const handleModel = () => {
    setisModalOpen((prev) => !prev)
  }

  return (
   <>
    <h3>Modal - Machine Coding Question</h3>
     <button onClick={handleModel}>Open Modal</button>
    <Modal isModalOpen={isModalOpen} onClose={handleModel}/>
   </>
  )
}

export default App
