import dotenv from "dotenv"
dotenv.config() // Must be at the very top

import dns from "dns"
import express from "express"
import connectDB from "./db/db.config.js"
import authRoutes from "./routes/authRoutes.js"

const app = express()
const PORT = process.env.PORT || 3000

// DNS Fix for MongoDB Atlas timeout issues
dns.setServers(["8.8.8.8", "8.8.4.4"])

// Middleware to parse JSON
app.use(express.json())

// Connect to Real MongoDB Database
connectDB(process.env.MONGODB_URL)

// Routes Mount
app.use("/api/auth", authRoutes)

app.get("/health", (req, res) => {
    res.status(200).json({
        status: 200,
        health: true,
        success: true
    })
})

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port: ${PORT}`)
})