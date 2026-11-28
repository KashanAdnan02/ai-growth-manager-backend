
import mongoose from "mongoose"

const connectDB = async (URI) => {
    try {
        await mongoose.connect(URI)
        console.log("MongoDB connected successfully!")
    } catch (error) {
        console.log("MongoDB connection error:", error.message)
    }
}

export default connectDB
