import express from "express"
import { addEvent, getHeatmap, getSessionEvents, getSessions } from "../controllers/event.controllers.js"

let eventRouter=express.Router()

eventRouter.post("/add",addEvent)
eventRouter.get("/sessions",getSessions)
eventRouter.get("/sessions/:sessionId",getSessionEvents)
eventRouter.get("/heatmap",getHeatmap)

export default eventRouter
