
import './App.css'
import Tabs from './components/Tabs'

function App() {

  const data = [
    {
      id: 1,
      title: "Tab 1",
      content: "This is Tab Content 1"
    },
    {
      id: 2,
      title: "Tab 2",
      content: "This is Tab Content 2",
    },
    {
      id: 3,
      title: "Tab 3",
      content: "This is Tab Content 3"
    }
  ]

  return (
    <>
      <div>
        <h3>Machine Coding - Tabs Comopnent </h3>
        <Tabs data = {data}/>
      </div>
    </>
  )
}

export default App
