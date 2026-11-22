import mongoose from "mongoose"

const connectDB = async (URI) => {
    try {
        await mongoose.connect(URI)
        console.log("mongodb connected successfully!")
    } catch (error) {
        console.log("mongodb not connected!")
    }
}

export default connectDB