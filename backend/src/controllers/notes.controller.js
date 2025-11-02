import { Note } from "../models/notes.model.js";
import { ApiError } from "../utilities/ApiError.js";
import { ApiResponse } from "../utilities/ApiResponse.js";
import logger from "../utilities/logger.js";

const createNotes = async (req, res) => {
    const {title , content} = req.body

    if (!(title || content)) {
        logger.warn("Content or title not found")
        throw new ApiError(404, "Content and title is required")
    }

    const notes = await Note.create({
        content: content,
        title: title,
        owner: req.user._id
    })
    
    // Using pino logger for efficient logging
    logger.info({notes} , "Notes created Successfully")

    return res
    .status(201)
    .json(
        new ApiResponse(201, notes, "Notes Created Successfully")
    )
}

const getNotes = async (req, res) => {
    const userID = req.user._id

    if (!userID) {
        logger.warn("User Id not found")
        throw new ApiError(404, "User Id required")
    }
     
    const userNotes = await Note.find({owner:req.user._id})

    // Using pino logger for efficient logging
    logger.info({userNotes}, "Notes fetched Successfully")

    if (!userNotes.length) {
        logger.error("Notes not found for this user")
        throw new ApiError(404, "No Notes for this user")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, userNotes, "Fetched Notes Successfully")
    )
}

const getNoteById = async (req, res) => {
    const { notesId } = req.params

    if (!notesId) {
        logger.warn("notesId not found")
        throw new ApiError(400, "Note ID is required");
    }

    const note = await Note.findById( notesId )

    if (!note) {
        logger.warn("Note not found")
        throw new ApiError(404 , "Note not found")
    }

    logger.info({note} , "Note for the requested id")

    return res
    .status(200)
    .json(
        new ApiResponse(200, note , "Note with requested Id Fetched Successfully")
    )
}

const getNoteByText = async (req, res) => {
    const { text } = req.query

    if (!text) {
        logger.warn("Text required")
        throw new ApiError(400 , "Text required")
    }

    const note = await Note.find({
        $or : [
            { title: { $regex: text, $options: "i" } },
            { content : { $regex : text , $options : "i"}}
        ]
    })

    if (!note.length) {
        logger.warn("No note found with this text")
        throw new ApiError(404, "Note with this text not found")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, note , "Notes with the requested query found successfullly")
    )
}

const updateNotes = async (req, res) => {
    const {notesId} = req.params
    const {updatedtitle, updatedContent} = req.body

    if (!notesId) {
        logger.warn("notesId not found")
        throw new ApiError(400, "Note ID is required");
    }
    if (!(updatedtitle || updatedContent)) {
        logger.warn("new content not found")
        throw new ApiError(400, "At least one field (title or content) is required");
    }


    const updatedNotes = await Note.findByIdAndUpdate(
        notesId,
        {
            $set: {
                ...(updatedtitle &&  { title : updatedtitle }),
                ...(updatedContent && { content: updatedContent })
            }
        },
        {
            new: true
        }
    )

    // Using pino logger for efficient Logging
    logger.info({updatedNotes}, "Content of note updated successfully")

    if (!updatedNotes) {
        logger.error("Content didn't update")
        throw new ApiError(404, "Notes could not be updated")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, updatedNotes , "Notes updated Successfully")
    )
}

const deleteNotes = async(req, res) => {
    const {notesId} = req.params;

    if (!notesId) {
        logger.warn("notesId not found")
        throw new ApiError(404, "Notes Id is required")
    }
    await Note.findByIdAndDelete(notesId)

    // Using pino logger for efficient logging
    logger.info("Notes Deleted Successfully")
 
    return res
    .status(200)
    .json(
        new ApiResponse(200, null, "Notes Deleted Successfully")
    )
}

export {
    createNotes,
    getNotes,
    getNoteById,
    getNoteByText,
    updateNotes,
    deleteNotes
}