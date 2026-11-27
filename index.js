
import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.config.js"
import contentPillarRoutes from "./routes/contentPillar.routes.js"

dotenv.config()

const app = express()
const PORT = 3000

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

// Content Pillars API
app.use("/api/content-pillars", contentPillarRoutes)

app.listen(PORT, () => {
    console.log("Server is running on PORT: " + PORT)
})
