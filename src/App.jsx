import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import  AnimatedEmoji from './logo'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < AnimatedEmoji/>
    </>
  )
}

export default App
