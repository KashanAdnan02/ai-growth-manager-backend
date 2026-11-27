import dotenv from "dotenv"
dotenv.config()

import express from "express"
import workspaceRoutes from "./routes/workspace.routes.js";
import connectDB from "./db/db.config.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
connectDB(process.env.MONGODB_URL)

app.get("/health", (req, res) => {
    res.status(200).json({
        status: 200,
        health: true,
        success: true
    })
})

app.get("/", (req, res) => {
    res.status(200).json({
        data: {
            user: "abdullah@gmail.com"
        }
    })
})

app.use("/api/workspaces", workspaceRoutes);

app.listen(PORT, () => {
    console.log("Server is running on PORT: " + PORT)
})