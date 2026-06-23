(function(){

let serverUrl="http://localhost:8000"

function getSessionId(){
    let sessionId=localStorage.getItem("session_id")
    if(!sessionId){
        sessionId="session_"+Date.now()+"_"+Math.random().toString(36).substring(2,10)
        localStorage.setItem("session_id",sessionId)
    }
    return sessionId
}

let sessionId=getSessionId()

function sendEvent(eventData){
    fetch(serverUrl+"/api/event/add",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(eventData)
    }).catch((error)=>{
        console.log(error)
    })
}

function trackPageView(){
    sendEvent({
        sessionId,
        eventType:"page_view",
        pageUrl:window.location.href,
        timestamp:new Date().toISOString()
    })
}

function trackClicks(){
    document.addEventListener("click",function(event){
        sendEvent({
            sessionId,
            eventType:"click",
            pageUrl:window.location.href,
            timestamp:new Date().toISOString(),
            x:event.clientX,
            y:event.clientY
        })
    })
}

trackPageView()
trackClicks()

})()
