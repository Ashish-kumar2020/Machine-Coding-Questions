
import './App.css'
import { OTP } from './components/OTP'

function App() {

  const otpInputLength = 4;


  return (
  <>
    <h3>OTP - Input Machine Coding Question</h3>
    <OTP otpInputLength = {otpInputLength}/>
  </>
  )
}

export default App
