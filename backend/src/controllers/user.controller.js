import { User } from "../models/user.model.js";
import { Note } from "../models/notes.model.js";
import { ApiError } from "../utilities/ApiError.js";
import { ApiResponse } from "../utilities/ApiResponse.js";
import logger from "../utilities/logger.js";
import jwt from "jsonwebtoken";

const options = {
    httpOnly : true,
    secure: false,
    sameSite: "lax",
    path: "/"
}

const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId)

        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshTokens = refreshToken
        await user.save({ validateBeforeSave: false })

        return { accessToken , refreshToken }
    }
    catch(error) {
        logger.error("Failed generating access and refresh tokens")
        throw new ApiError(500, "Failed generating access and refresh tokens")
    }
}

const registerUser = async (req, res) => {
    const {username, fullName, email, password} = req.body
    
    // Using pino logger for efficient logging
    logger.info({req : req.body} , "Register user Request")

    if (fullName === "") {
    logger.warn("fullname is missing")
    throw new ApiError(400, "fullname is required")
    } 
    else if (email === "") {
    logger.warn("email is missing")
    throw new ApiError(400, "email is required")
    }
    else if (username === "") {
    logger.warn("username is missing")
    throw new ApiError(400, "username is required")
    }
    else if (password === "") {
    logger.warn("password is missing")
    throw new ApiError(400, "password is required")
}
  
    const existedUser = await User.findOne({
        $or : [{username} , {email}]
    })
    

    if (existedUser) {
        logger.warn("User with same username or email already exists")
        throw new ApiError(400, "Email or username already exists")
    }

    const createdUser = await User.create({
        username: username,
        fullName : fullName,
        email : email,
        password : password
    })

    // Using pino logger for efficient logging
    logger.info({createdUser} , "Account created Successfully")


    if (!createdUser) {
       
        // Using pino logger for efficient logging
        logger.error("Account not created Successfully")
        throw new ApiError(500, "Something went wrong while Registering User")
    }

    return res
    .status(201)
    .json(
        new ApiResponse(201, createdUser , "User registered Successfully")
    )
}

const loginUser = async (req, res) => {
    const {email, password} = req.body 

    if (!email || !password) {
        logger.warn("Email or password missing")
        throw new ApiError(404 , "Both Email and password is required");    
    }

    const user = await User.findOne({email})
    if (!user) {
        logger.warn("Email is incorrect")
        throw new ApiError(404 , "Email is incorrect");
        
    }

    const isPasswordValid = await user.isPasswordCorrect(password)
    if (!isPasswordValid) {
        logger.warn("Password is incorrect")
        throw new ApiError(401, "Password is incorrect")
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    return res
    .status(200)
    .cookie("accessToken" , accessToken, options)
    .cookie("refreshToken" , refreshToken, options)
    .json(
        new ApiResponse(200 , loggedInUser , "User Loggedin Successfully")
    )
}

const logoutUser = async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {refreshTokens : null}
        },
        {
            new: true
        }
    )

    return res
    .status(200)
    .clearCookie("accessToken" , options)
    .clearCookie("refreshToken" , options)
    .json(
        new ApiResponse(200 , {} , "User Loggedout Successfully")
    )
}

const changeCurrentPassword = async (req, res) => {
    const {currentPassword, newPassword} = req.body
    if (!currentPassword || !newPassword) {
        logger.warn("Current and new password required")
        throw new ApiError(404, "Current and new password required")
    }

    const user = await User.findById(req.user._id).select("+password")

    if (!user) {
        logger.warn("User not found")
        throw new ApiError(404, "User not found")
    }

    const isPasswordValid = await user.isPasswordCorrect(currentPassword)
    if (!isPasswordValid) {
        logger.warn("Password is incorrect")
        throw new ApiError(401, "Password is incorrect")
    }

    user.password = newPassword
    await user.save({validateBeforeSave: false})
 
    return res
    .status(200)
    .json(new ApiResponse(200, {} , "Password changes successfully"))

}

const updateAccountDetails = async(req,res) => {
    const {username , fullName , email} = req.body

    const updateDetails = await User.findByIdAndUpdate(
        req.user?._id, 
        {
            $set : {username , fullName , email}
        },
        {
            new: true
        }
    ).select("-password")

    logger.info({username : username , fullName : fullName , email : email} , "Update Account Details")

    return res
    .status(200)
    .json(
        new ApiResponse(200, updateDetails, "Account Details Updated Successfully")
    )
}

const refreshAccessToken = async(req, res) => {
    const incomingRefreshToken = req.cookies?.refreshToken
    if (!incomingRefreshToken) {
        logger.warn("Unauthorized Request")
        throw new ApiError(401, "Unauthorized Request")
    }

    try {
        const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET)
        const user = await User.findById(decodedToken._id)
        if (!user) {
            logger.warn("Invalid Refresh Token")
            throw new ApiError(401, "Invalid Refresh Token")
        }
    
        if (incomingRefreshToken !== user?.refreshTokens) {
            logger.warn("Refresh Token expired or used")
            throw new ApiError(401, "Refresh Token expired or used")
        }
    
        const {accessToken , refreshToken} = await generateAccessAndRefreshTokens(user._id)
    
        return res
        .status(200)
        .cookie("accessToken" , accessToken, options)
        .cookie("refreshToken" , refreshToken, options)
        .json(
            new ApiResponse(200, {accessToken, refreshToken} , "Access Token refreshed Successfully")
        )
    } catch (error) {
        logger.warn("Invalid or Malformed refresh token")
        throw new ApiError(401, error?.message || "Invalid or Malformed refresh token")
    }

}

const getCurrentUser = async(req, res) => {

    logger.info({user : req.user._id , email : req.email}, "Fetched User")

    return res
    .status(200)
    .json(
        new ApiResponse(200, req.user, "User Fetched Successfully")
    )
}

const resetPassword = async(req, res) => {
    const { email , newPassword , confirmNewPassword } = req.body

    if (!(email && newPassword && confirmNewPassword)) {
        logger.warn("All Fields required")
        throw new ApiError(404 , "All Fields required")
    }

    const user = await User.findOne({email})

    if (!user) {
        logger.warn("User with the entered email not found")
        throw new ApiError(404, "User with the entered email not found")
    }

    if (newPassword !== confirmNewPassword) {
        logger.warn("New and Confirm New Password both should be same")
        throw new ApiError(404, "New and Confirm New Password both should be same")
    }


    user.password = newPassword
    await user.save({validateBeforeSave : false})

    return res
    .status(200)
    .json(
        new ApiResponse(200, {} , "Password Reset Successfully")
    )
}

const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.user._id)

    const result = await Note.deleteMany({ owner: req.user._id })
    logger.info({result}, "Notes deleteMany result")

    logger.info("User account deleted successfully")

    return res
    .status(200)
    .clearCookie("accessToken" , options)
    .clearCookie("refreshToken" , options)
    .json(
        new ApiResponse(200 , {} , "User account deleted successfully")
    )
}

export {
    registerUser,
    loginUser,
    logoutUser,
    changeCurrentPassword,
    updateAccountDetails,
    refreshAccessToken,
    getCurrentUser,
    resetPassword,
    deleteUser,
    generateAccessAndRefreshTokens
}