
// import { useState } from 'react'
import './App.css'
import Counter from './component/Counter'
// import FileExplorer from './component/FileExplorer'
// import { fileSystem } from './data'







function App() {
  // const [explorerData, setExplorerData] = useState(fileSystem)

  return (
    <>
      {/* <FileExplorer explorerData={explorerData} setExplorerData={setExplorerData} parentId={null}/> */}
      <Counter/>
      <Counter/>
    </>  
  )
}

export default App
