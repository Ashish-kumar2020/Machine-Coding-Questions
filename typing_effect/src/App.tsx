
import './App.css'
import TypingEffect from './components/TypingEffect'

function App() {

  const text = "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa voluptate officiis dolorem cumque minus aspernatur explicabo cupiditate commodi eum quos magnam quam quaerat, amet fuga aperiam rem cum labore qui odio optio facere. Eum repellendus, molestias reiciendis vero aliquam ex!"

  const speed = 10;
  return (
  <>
    <h3>Typing Effect machine coding question</h3>
    <TypingEffect text={text} speed={speed}/>
    
  </>
  )
}

export default App
