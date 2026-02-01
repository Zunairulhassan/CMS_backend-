import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

async function connectDB() {
    try {
        if (!process.env.MONGODB_URL) {
            console.error("MONGODB_URL is not defined in environment variables!");
            process.exit(1);
        }
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("db connected");
    } catch (error) {
        console.error(error.message || error);
        process.exit(1);
    }
}

export default connectDB;