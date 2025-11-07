import { describe, test, expect, jest } from "@jest/globals"

jest.unstable_mockModule("../models/notes.model.js" , () => ({
    Note : {
        create : jest.fn(),
        find : jest.fn(),
        findByIdAndUpdate : jest.fn(),
        findByIdAndDelete : jest.fn()
    }
}))

jest.unstable_mockModule("../utilities/logger.js" , () => ({
    default : {
        warn : jest.fn(),
        info : jest.fn(),
        error : jest.fn()
    }
}))

const { Note } = await import("../models/notes.model.js")
const {
    createNotes,
    getNotes,
    getNoteById,
    getNoteByText,
    updateNotes,
    deleteNotes
} = await import("../controllers/notes.controller.js")

const mockResponse = () => {
    const res = {}
    res.status = jest.fn().mockReturnValue(res)
    res.json = jest.fn().mockReturnValue(res)
    return res
}

describe("Notes Controller Test" , () => {
    describe("Creating Notes Function test" , () => {
        test("Notes created Successfully" , async() => {
           const req = { body : { title : "First Note" , content : "This is the first note of the app" } , user : { _id : "123"}}
           const res = mockResponse()

           Note.create = jest.fn().mockResolvedValue({ title : req.body.title , content : req.body.content , owner : req.user._id })

           await createNotes(req,res)
           expect(res.status).toHaveBeenCalledWith(201)
        })

        test("Throw Error if title or content is missing" , async () => {
            const req = { body : { content : "This is the first note of the app" } , user : { _id : "123"}}
            const res = mockResponse()

            // Note.create = jest.fn().mockResolvedValue(null)

            await expect(createNotes(req,res)).rejects.toThrow("Content and title is required")
        })
    })

    describe("Fetching Notes Function Test" , () => {
        test("Notes Fetched Successfully" , async() => {
            const req = { user : { _id : "123"}}
            const res = mockResponse()

            Note.find = jest.fn().mockResolvedValue([true])

            await getNotes(req,res)

            expect(res.status).toHaveBeenCalledWith(200)
        })

        test("Throw Error if UserId not found" , async() => {
            const req = { user : {}}
            const res = mockResponse()

            await expect(getNotes(req,res)).rejects.toThrow("User Id required")
        })

        test("Throw Error if there is no note of requested user" , async () => {
            const req = { user : { _id : "123"}}
            const res = mockResponse()

            Note.find = jest.fn().mockResolvedValue([])

            await expect(getNotes(req,res)).rejects.toThrow("No Notes for this user")
        })

        test("Notes fetched by Id successfully" , async () => {
            const req = { params : { notesId : 2334567} }
            const res = mockResponse()

            Note.findById = jest.fn().mockResolvedValue(true)

            await getNoteById(req, res)

            expect(res.status).toHaveBeenCalledWith(200)
        })

        test("Throw error if there is no notesId" ,async () => {
            const req = { params : {} }
            const res = mockResponse()
            
            await expect(getNoteById(req,res)).rejects.toThrow("Note ID is required")
        })

        test("Throw error if there is no note found with requested id" , async () => {
            const req = { params : {notesId : 123456}}
            const res = mockResponse()

            Note.findById = jest.fn().mockResolvedValue(false)

            await expect(getNoteById(req,res)).rejects.toThrow("Note not found")
        })

        test("Notes Fetched By text (title/content) successfully" , async () => {
            const req = { query : { text : "Hello" } }
            const res = mockResponse()

            Note.find = jest.fn().mockResolvedValue([true])

            await getNoteByText(req, res)

            expect(res.status).toHaveBeenCalledWith(200)
        })

        test("Throw error if there is no note found with the requested text" , async () => {
            const req = { query : { text : "ghlj" } }
            const res = mockResponse()

            Note.find = jest.fn().mockResolvedValue([])

            await expect(getNoteByText(req,res)).rejects.toThrow("Note with this text not found")
        })

        test("Throw error if text not found" , async () => {
            const req = { query : {} }
            const res = mockResponse()
            
            await expect(getNoteByText(req,res)).rejects.toThrow("Text required")

        })
    })

    describe("Updating Notes Function Test" , () => {
        test("Notes updated Successfully" , async () => {
           const req = { 
            params : { notesId : "123456789"} , 
            body : { updatedtitle : "This is updated title", updatedContent : "This is updated content of notes"}
           }
           const res = mockResponse()

           Note.findByIdAndUpdate = jest.fn().mockResolvedValue(
            {
                notesId : req.params.notesId , 
                updatedtitle : "This is updated title", 
                updatedContent : "This is updated content of notes"
            }
           )

           await updateNotes(req, res)
           expect(res.status).toHaveBeenCalledWith(200)
        })

        test("Throw Error if notesId not found" , async () => {
            const req = { 
            params : {} , 
            body : { updatedtitle : "This is updated title", updatedContent : "This is updated content of notes"}
           }
           const res = mockResponse()

           await expect(updateNotes(req, res)).rejects.toThrow("Note ID is required")
        })

        test("Throw Error if updated Title or updated Content is not entered" , async () => {
            const req = { 
            params : { notesId : "123456789"} , 
            body : {}
           }
           const res = mockResponse()

           await expect(updateNotes(req, res)).rejects.toThrow("At least one field (title or content) is required")
        })

        test("Throw Error if Notes could not be updated" , async () => {
            const req = { 
            params : { notesId : "123456789"} , 
            body : { updatedtitle : "This is updated title", updatedContent : "This is updated content of notes"}
           }
           const res = mockResponse()

           Note.findByIdAndUpdate = jest.fn().mockResolvedValue(null)

           await expect(updateNotes(req,res)).rejects.toThrow("Notes could not be updated")
        })
    })

    describe("Delete Notes Function Test" , () => {
        test("Notes Deleted Successfully" , async () => {
          const req = { params : { notesId : "123456789"}}
          const res = mockResponse()

          Note.findByIdAndDelete = jest.fn().mockResolvedValue(true)

          await deleteNotes(req , res)

          expect(res.status).toHaveBeenCalledWith(200)
        })

        test("Throw Error if NotesID is not present" , async () => {
          const req = { params : {}}
          const res = mockResponse()

          await expect(deleteNotes(req , res)).rejects.toThrow("Notes Id is required")
        })
    })
})