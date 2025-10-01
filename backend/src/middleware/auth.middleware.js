import { ApiError } from "../utilities/ApiError.js"
import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js"
import logger from "../utilities/logger.js"

export const verifyJWT = async (req, res, next) => {
    try {
        const token = req.cookies.accessToken
    
        if (!token) {
            logger.warn("Unauthorized Request")
            throw new ApiError(404, "Unauthorized Request")
        }
    
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
    
        if (!user) {
            logger.warn("Invalid Access Token")
            throw new ApiError(404, "Invalid Access Token")
        }
    
        req.user = user
        next()
    } catch (error) {
        logger.warn("Invalid Access Token")
        throw new ApiError(404, error?.message)
    }
}