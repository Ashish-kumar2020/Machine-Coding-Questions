
import Accodian from './Accodian'
import './App.css'

function App() {
  
  const data = [
    {
      id: 1,
      title: "Accordion 1",
      content: "This is Accordion 1 content"
    },
    {
      id: 2,
      title: "Accordion 2",
      content: "This is Accordion 2 content"
    },
    {
      id: 3,
      title: "Accordion 3",
      content: "This is Accordion 3 content"
    }
  ]

  return (
    <>
      <h3>Accordion</h3>
      <Accodian data ={data}/>
    </>
  )
}

export default App
