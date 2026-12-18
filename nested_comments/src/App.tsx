

import './App.css'
import Comments from './components/Comments'


const data = [
  {
    id: "1",
    commentsTitle: "This is Main Comment 1",
    child: [
      {
        id: "2",
        commentsTitle: "This is first Child Comments",
        child: [

        ]
      }
    ]
  },
  {
     id: "3",
    commentsTitle: "This is Main Comment 2",
    child: [
      {
        id: "4",
        commentsTitle: "This is Second Child First Comments",
        child: [

        ]
      }
    ]
  }
]

function App() {
 

  return (
 <>
 <h3>Nested Comments - Machine Coding Question</h3>
 <Comments data={data}/>
 </>
  )
}

export default App
