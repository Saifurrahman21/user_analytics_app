import React, { useState } from 'react'
import Sessions from './pages/Sessions'
import Heatmap from './pages/Heatmap'

function App() {
  let [tab,setTab]=useState("sessions")

  return (
    <div className="app">
      <h1>Analytics Dashboard</h1>

      <div className="tabs">
        <button className={tab==="sessions"?"tabBtn active":"tabBtn"} onClick={()=>setTab("sessions")}>Sessions</button>
        <button className={tab==="heatmap"?"tabBtn active":"tabBtn"} onClick={()=>setTab("heatmap")}>Heatmap</button>
      </div>

      {tab==="sessions" && <Sessions/>}
      {tab==="heatmap" && <Heatmap/>}
    </div>
  )
}

export default App
