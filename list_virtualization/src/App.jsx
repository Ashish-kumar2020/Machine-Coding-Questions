
import './App.css'
import VirtualizedList from './components/VirtualizedList'


const LIST = Array.from({length: 100000}, (_, index) => index+1)

function App() {
  

  return (
   <>
    <div>
      <h3>List Virtualization - Machine Coding Question</h3>
      <VirtualizedList list={LIST} height={400} width={300} itemHeight={35}/>
    </div>
   </>
  )
}

export default App
