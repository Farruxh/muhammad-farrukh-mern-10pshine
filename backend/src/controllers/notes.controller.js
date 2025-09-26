import { Notes } from "../models/Notes.models.js";
import { ApiError } from "../../utilities/ApiError.js";
import { ApiResponse } from "../../utilities/ApiRsponse.js";
import logger from "../../utilities/logger.js";

const createNotes = async (req, res) => {
    const {content, title} = req.body

    if (!content || !title) {
        throw new ApiError(404, "Content and title is required")
    }

    const notes = await Notes.create({
        content: content,
        title: title,
        owner: req.user._id
    })
    
    // Using pino logger for efficient logging
    logger.info(`Notes created Successfully ${notes}`)

    return res
    .status(201)
    .json(
        new ApiResponse(201, notes, "Notes Created Successfully")
    )
}

const getNotes = async (req, res) => {
    const {userID} = req.params

    if (!userID) {
        throw new ApiError(404, "User Id required")
    }
     
    const userNotes = await Notes.find({owner:req.user._id})

    // Using pino logger for efficient logging
    logger.info(`Notes fetched Successfully ${userNotes}`)

    if (!userNotes.length) {
        throw new ApiError(404, "No Notes for this user")
    }

    return res
    .status(201)
    .json(
        new ApiResponse(200, userNotes, "Fetched Notes Successfully")
    )
}

const updateNotes = async (req, res) => {
    const {updatedContent} = req.body
    const {notesId} = req.params

    if (!updatedContent || !notesId) {
        throw new ApiError(404, "Notes id and new content required")
    }

    const updatedNotes = await Notes.findByIdAndUpdate(
        notesId,
        {
            $set: {
                content: updatedContent
            }
        },
        {
            new: true
        }
    )

    // Using pino logger for efficient Logging
    logger.info(`Content of note updated Successfully ${updatedNotes}`)

    if (!updatedNotes) {
        throw new ApiError(404, "Notes could not be updated")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(202, updatedNotes , "Notes updated Successfully")
    )
}

const deleteNotes = async(req, res) => {
    const {notesId} = req.params;

    if (!notesId) {
        throw new ApiError(404, "Notes Id is required")
    }
    const deletedNotes =  await Notes.findByIdAndDelete(notesId)

    // Using pino logger for efficient logging
    logger.info("Notes Deleted Successfully")
 
    if (!deletedNotes) {
        throw new ApiError(404, "Error while deleting notes")
    }
    return res
    .status(202)
    .json(
        new ApiResponse(200, null, "Notes Deleted Successfully")
    )
}

export {
    createNotes,
    getNotes,
    updateNotes,
    deleteNotes
}