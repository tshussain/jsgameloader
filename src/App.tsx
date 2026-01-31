import { useState } from 'react'
import './App.css'
import { GameRunner } from "./GameRunner"; 

function App() {
  return (
    <>
      <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>My Game Platform</h1>
      
      {/* Call the GameRunner composable */}
      <GameRunner/>
    </div>
    </>
  )
}

export default App
