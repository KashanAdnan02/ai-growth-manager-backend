import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import connectDB from "./db/db.config.js"
import router from "./routes/authRouter.js"


dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

connectDB(process.env.MONGODB_URL)

app.use(express.json())
app.use(cookieParser())

// Existing Routes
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

// Auth Routes
app.use("/api/auth", router)

app.listen(PORT, () => {
    console.log("Server is running on PORT: " + PORT)
})