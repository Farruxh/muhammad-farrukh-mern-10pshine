import mongoose from "mongoose";
import logger from "../src/utilities/logger.js";
import dotenv from "dotenv"

dotenv.config()

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/Notes`)
        logger.info({connection : connectionInstance.connection.host} , "MongoDB connected !! DB Host:")
    } catch (error) {
        logger.error({error} , "MongoDB connection error")
        process.exit(1)
    }
}

export default connectDB; 
