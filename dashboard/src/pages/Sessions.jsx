import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'

function Sessions() {
let [sessions,setSessions]=useState([])
let [selectedSession,setSelectedSession]=useState(null)
let [sessionEvents,setSessionEvents]=useState([])
let {serverUrl}=useContext(authDataContext)

const getSessions=async ()=>{
    try {
        let result=await axios.get(serverUrl+"/api/event/sessions")
        setSessions(result.data)
    } catch (error) {
        console.log(error)
    }
}

const handleOpenSession=async (sessionId)=>{
    try {
        setSelectedSession(sessionId)
        let result=await axios.get(serverUrl+`/api/event/sessions/${sessionId}`)
        setSessionEvents(result.data)
    } catch (error) {
        console.log(error)
    }
}

useEffect(()=>{
    getSessions()
},[])

if(selectedSession){
    return (
        <div className="card">
            <button className="tabBtn" onClick={()=>setSelectedSession(null)}>Back</button>
            <h3>Session: {selectedSession}</h3>
            {sessionEvents.map((event)=>(
                <div key={event._id}>
                    <b>{event.eventType}</b> - {event.pageUrl}
                    <br/>
                    <small>{new Date(event.timestamp).toLocaleString()}</small>
                </div>
            ))}
        </div>
    )
}

  return (
    <div className="card">
        <h3>All Sessions</h3>
        {sessions.map((session)=>(
            <div className="sessionRow" key={session._id} onClick={()=>handleOpenSession(session._id)}>
                <span>{session._id}</span>
                <span>{session.totalEvents} events</span>
            </div>
        ))}
    </div>
  )
}

export default Sessions
