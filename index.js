
import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import connectDB from "./db/db.config.js"
import contentPillarRoutes from "./routes/contentPillar.routes.js"
import router from "./routes/authRouter.js"
import workspaceRoutes from "./routes/workspace.routes.js";
import authRoutes from "./routes/authRoutes.js"
import researchRoutes from "./routes/researchRoute.js";


dotenv.config()


const app = express()


const PORT = process.env.PORT || 3000
app.use(express.json())

connectDB(process.env.MONGODB_URL)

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

app.use("/api/content-pillars", contentPillarRoutes)
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/auth", router)
app.use("/api/research", researchRoutes);

app.listen(PORT, () => {
    console.log("Server is running on PORT: " + PORT)
})
