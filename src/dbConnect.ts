import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

export default async function DB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL ||  "")
        console.log("database UP")
    } catch (error) {
        console.log("database Down")
    }
}