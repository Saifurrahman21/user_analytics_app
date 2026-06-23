import mongoose from "mongoose"

const eventSchema=new mongoose.Schema({
sessionId:{
    type:String,
    required:true
},
eventType:{
    type:String,
    required:true
},
pageUrl:{
    type:String,
    required:true
},
timestamp:{
    type:Date,
    default:Date.now
},
x:{
    type:Number
},
y:{
    type:Number
}

},{timestamps:true})

const Event=mongoose.model("Event",eventSchema)
export default Event
