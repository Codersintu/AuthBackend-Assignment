import express from "express"
import type { NextFunction, Request, Response } from "express"
import DB from "./dbConnect.js"
import authRouter from "./router/auth.router.js"
import cors from "cors";
import todoRouter from "./router/todo.router.js";
const app = express()
app.use(express.json())

DB();// db connected
app.use(cors({ origin: "http://localhost:3000" }))
app.get("/", (req, res) => {
  res.send("API is running")
})

app.use("/api/v1", authRouter)
app.use("/api/v1", todoRouter)

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  })
})

const PORT = 3003
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
