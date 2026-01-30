import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { GameRunner } from "./GameRunner"; 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>My Game Platform</h1>
      
      {/* Call the GameRunner composable */}
      <GameRunner width={1024} height={768} />
    </div>
    </>
  )
}

export default App
