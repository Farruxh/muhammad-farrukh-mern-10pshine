import { describe, expect, jest, test } from "@jest/globals"
import jwt from "jsonwebtoken"

jest.unstable_mockModule("../models/user.model.js", () => ({
  User: {
    create: jest.fn(),
    findOne: jest.fn(),
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn()
  }
}));

jest.unstable_mockModule("../models/notes.model.js" , () => ({
  Note : {
    deleteMany : jest.fn()
  }
}))

jest.unstable_mockModule("../utilities/logger.js", () => ({
    default : {
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
    }
}));

const { User } = await import ("../models/user.model.js")
const { Note } = await import ("../models/notes.model.js")
const { registerUser,
  loginUser, 
  logoutUser, 
  changeCurrentPassword, 
  updateAccountDetails, 
  getCurrentUser, 
  refreshAccessToken,
  deleteUser,
  resetPassword ,
  generateAccessAndRefreshTokens
} = await import ("../controllers/user.controller.js")


const mockResponse = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  res.cookie = jest.fn().mockReturnValue(res)
  res.clearCookie = jest.fn().mockReturnValue(res)
  return res
};

describe("User Controller Test" , () => { 
  describe("Registering User Function Test", () => {
    test("Account created Successfully", async () => {
        const req = { body: { username: "Farrukh", fullName : "Muhammad Farrukh" , email: "234@test.com" , password : "123" } }
        const res = mockResponse()

        User.findOne = jest.fn().mockResolvedValue(null)
        User.create = jest.fn().mockResolvedValue({ 
          username : req.body.username , 
          fullName : req.body.fullName , 
          email : req.body.email , 
          password : req.body.password
        })

        await registerUser(req, res)

        expect(res.status).toHaveBeenCalledWith(201)
    })

    test("Throw Error if User with same username or email already exists" , async () => {
      const req = { body: { username: "Farrukh", fullName : "Muhammad Farrukh" , email: "234@test.com" , password : "123" } }
      const res = mockResponse()

      User.findOne = jest.fn().mockResolvedValue(true)

      await expect(registerUser(req,res)).rejects.toThrow("Email or username already exists")
    })

    test("Throw Error if account does not created successfully" , async () => {
      const req = { body: { username: "Farrukh", fullName : "Muhammad Farrukh" , email: "234@test.com" , password : "123" } }
      const res = mockResponse()

      User.findOne = jest.fn().mockResolvedValue(null)
      User.create = jest.fn().mockResolvedValue(null)

      await expect(registerUser(req, res)).rejects.toThrow("Something went wrong while Registering User")
    })
  })  
    
  describe("Log in User Function Test" , () => {
    test("Log in user successfully" , async () => {
      const req = { body : { email: "234@test.com" , password : "123" , }}
      const res = mockResponse()

      const mockUser = {
          _id: "123",
          email: "234@test.com",
          isPasswordCorrect: jest.fn().mockResolvedValue(true),
      };

      User.findOne = jest.fn().mockResolvedValue(mockUser)

      User.findById = jest.fn(() => ({
          select: jest.fn().mockResolvedValue({
              _id: "123",
              email: "234@test.com",
              fullName: "Muhammad Farrukh",
          }),
          generateAccessToken: jest.fn().mockReturnValue("mockAccessToken"),
          generateRefreshToken: jest.fn().mockReturnValue("mockRefreshToken"),
          save: jest.fn().mockResolvedValue(true),
      }));

      await loginUser(req, res)
      expect(res.status).toHaveBeenCalledWith(200)
    })

    test("Throw error if password or email is missing", async () => {
      const req = { body : { email : "234@test.com"}}
      const res = mockResponse()

      await expect(loginUser(req, res)).rejects.toThrow("Both Email and password is required")
    })

    test("Throw error if Email is incorrect" , async () => {
      const req = { body : { email : "2345@test.com" , password : "123"}}
      const res = mockResponse()

      User.findOne = jest.fn().mockResolvedValue(null)

      await expect(loginUser(req, res)).rejects.toThrow("Email is incorrect")
    })

    test("Throw error if Password is incorrect" , async () => {
      const req = { body : { email : "234@test.com" , password : "125"}}
      const res = mockResponse() 

      const mockUser = {
          _id: "123",
          email: "234@test.com",
          isPasswordCorrect: jest.fn().mockResolvedValue(false),
      };

      User.findOne = jest.fn().mockResolvedValue(mockUser);

      await expect(loginUser(req,res)).rejects.toThrow("Password is incorrect")
    })
  })
  
  describe("Log out User Function Test" , () => {
    test("User Loggedout Successfully" , async () => {
      const req = { user : { _id : "123"}}
      const res = mockResponse()

      User.findByIdAndUpdate = jest.fn().mockResolvedValue()

      await logoutUser(req,res)

      expect(res.status).toHaveBeenCalledWith(200)
    })
  })

  describe("Change User Password Function Test" , () => {
    test("Password changes successfully", async () => {
      const req = { body : { currentPassword : "123" , newPassword : "1234"} , user : { _id : "123" }}
      const res = mockResponse()

      const mockUser = {
        isPasswordCorrect: jest.fn().mockReturnValue(true),
        save: jest.fn().mockResolvedValue(true)
      }
      User.findById = jest.fn().mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser),
      })

    await changeCurrentPassword(req, res)

    expect(res.status).toHaveBeenCalledWith(200)
    })

    test("Throw Error if Current or new password not entered" , async () => {
      const req = { body : { newPassword : "1234"} , user : { _id : "123"}}
      const res = mockResponse()

      await expect(changeCurrentPassword(req, res)).rejects.toThrow("Current and new password required")
    })

    test("Throw Error if User not found" , async () => {
      const req = { body : { currentPassword : "123" , newPassword : "1234"} , user : { _id : "123" } }
      const res = mockResponse()
      
      User.findById = jest.fn().mockReturnValue({
        select: jest.fn().mockResolvedValue(null)
      })

      await expect(changeCurrentPassword(req, res)).rejects.toThrow("User not found")
    })

    test("Throw error if current password is not correct" , async() => {
      const req = { body : { currentPassword : "234" , newPassword : "1234"} , user : { _id : "123" } }
      const res = mockResponse()

      const mockUser = {
          _id : "234",
          currentPassword : "234", 
          newPassword : "1234",
          isPasswordCorrect: jest.fn().mockResolvedValue(false),
          save: jest.fn().mockResolvedValue(true)
      };

      User.findById = jest.fn().mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser)
      })

      await expect(changeCurrentPassword(req,res)).rejects.toThrow("Password is incorrect")

    })
  })

  describe("Update User Account Details Function Test" , () => {
    test("Account Details Updated Successfully" , async () => {
      const req = { body : {username : "Ahmed" , fullName : "Ahmed Khan", email : "ah@gmail.com"}}
      const res = mockResponse()

      User.findByIdAndUpdate = jest.fn().mockReturnValue({
        select: jest.fn().mockResolvedValue()
      })

      await updateAccountDetails(req,res)

      expect(res.status).toHaveBeenCalledWith(200)

    })
  })

  describe("Refresh Access Token Function Test" , () => {

    test("Unauthorized Request" , async () => {
      const req = { cookies: {} }
      const res = mockResponse()
      
      await expect(refreshAccessToken(req,res)).rejects.toThrow("Unauthorized Request")

    })

    test("Invalid Refresh Token" , async () => {
      const req = { cookies: { refreshToken: "validToken" } }
      const res = mockResponse()

      User.findById = jest.fn().mockResolvedValue(null)
      jwt.verify = jest.fn().mockReturnValue(true)

      await expect(refreshAccessToken(req,res)).rejects.toThrow("Invalid Refresh Token")

    })

    test("Throw Error if Refresh Token expired or used", async () => {
      const req = { cookies: { refreshToken: "newToken" } }
      const res = mockResponse()

      jwt.verify = jest.fn().mockReturnValue({ _id: "123" })

      User.findById = jest.fn().mockResolvedValue({ refreshTokens: "oldToken" })

      await expect(refreshAccessToken(req, res)).rejects.toThrow("Refresh Token expired or used")
    })


    test("Throw Error if jwt malformed (catch block of the function)" , async () => {
      const req = { cookies: { refreshToken: "validToken" } }
      const res = mockResponse()

      jwt.verify = jest.fn(() => { 
        throw new Error("jwt malformed") 
      })

      await expect(refreshAccessToken(req,res)).rejects.toThrow("jwt malformed")
    })
  })

  describe("Get User Function Test" , () => {
    test("User Fetched Successfully" , async () => {
      const req =  { user : { _id : "123" , email : "234@test.com"} }
      const res = mockResponse()

      await getCurrentUser(req,res)

      expect(res.status).toHaveBeenCalledWith(200)
    })
  })

  describe("Reset Password Function Test" , () => {
    test("Password Reset Successfully" , async () => {
      const req = { body : { email : "234@test.com" , newPassword : "345", confirmNewPassword : "345"}} 
      const res = mockResponse()

      User.findOne = jest.fn().mockReturnValue({
        save : jest.fn().mockResolvedValue()
      })

      await resetPassword(req,res)

      expect(res.status).toHaveBeenCalledWith(200)
    })

    test("Throw error if any of three field is missing" , async () => {
      const req = { body : { email : "234@test.com" , newPassword : "345"}}
      const res = mockResponse()

      await expect(resetPassword(req, res)).rejects.toThrow("All Fields required")
    })

    test("Throw Error if email not found" , async () => {
      const req = { body : { email : "ds@test.com" , newPassword : "345" , confirmNewPassword : "345"}}
      const res = mockResponse()

      User.findOne = jest.fn().mockResolvedValue(null)

      await expect(resetPassword(req, res)).rejects.toThrow("User with the entered email not found")
    })

    test("Throw Error if New and Confirm New Password is not same" , async () => {
      const req = { body : { email : "234@test.com" , newPassword : "345" , confirmNewPassword : "678"}}
      const res = mockResponse()

      User.findOne = jest.fn().mockResolvedValue({ email : req.body.email})
      await expect(resetPassword(req,res)).rejects.toThrow("New and Confirm New Password both should be same")
    })
  })

  describe("Delete User Function Test" , () => {
    test("User account deleted successfully" , async () => {
      const req = { user : { _id : "123"}}
      const res = mockResponse()

      User.findByIdAndDelete = jest.fn().mockResolvedValue({});
      Note.deleteMany = jest.fn().mockResolvedValue(true)

      await deleteUser(req, res)

      expect(res.status).toHaveBeenCalledWith(200)

    })
  })
})
    

