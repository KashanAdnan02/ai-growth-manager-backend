import mongoose from "mongoose"

const connectDB = async (URI) => {
    try {
        const mongoUri = URI || process.env.MONGODB_URL || process.env.MONGODB_URI
        await mongoose.connect(mongoUri)
        console.log("mongodb connected successfully!")
    } catch (error) {
        console.log("mongodb not connected!", error.message)
    }
}

export default connectDB