import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import cors from "cors";
import eventRouter from "./routes/event.routes.js";

dotenv.config();
let app = express();

app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

let port = process.env.PORT || 8000;

app.use("/api/event", eventRouter);
app.get("/", (req, res) => {
    res.send("User Analytics Backend is Running 🚀");
});

app.listen(port, () => {
  connectDb();
  console.log("server started");
});
