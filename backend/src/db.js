import mongoose, { mongo } from "mongoose";
import logger from "../utilities/logger.js";
import dotenv from "dotenv"

dotenv.config()

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/Notes`)
        logger.info(`MongoDB connected !! DB Host: ${connectionInstance.connection.host}`)
    } catch (error) {
        logger.error(`MongoDB connection error ${error}`)
        process.exit(1)
    }
}

export default connectDB;