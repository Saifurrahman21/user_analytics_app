import Event from "../models/event.model.js"

export const addEvent=async (req,res)=>{
    try {
        const {sessionId,eventType,pageUrl,timestamp,x,y}=req.body

        const event=await Event.create({
            sessionId,
            eventType,
            pageUrl,
            timestamp,
            x,
            y
        })

        return res.status(201).json(event)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"add event error"})
    }
}

export const getSessions=async (req,res)=>{
    try {
        let sessions=await Event.aggregate([
            {
                $group:{
                    _id:"$sessionId",
                    totalEvents:{$sum:1},
                    lastSeen:{$max:"$timestamp"}
                }
            },
            {$sort:{lastSeen:-1}}
        ])

        return res.status(200).json(sessions)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"get sessions error"})
    }
}

export const getSessionEvents=async (req,res)=>{
    try {
        let sessionId=req.params.sessionId
        let events=await Event.find({sessionId}).sort({timestamp:1})

        return res.status(200).json(events)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"get session events error"})
    }
}

export const getHeatmap=async (req,res)=>{
    try {
        let pageUrl=req.query.pageUrl
        let clicks=await Event.find({pageUrl,eventType:"click"})

        return res.status(200).json(clicks)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"get heatmap error"})
    }
}
