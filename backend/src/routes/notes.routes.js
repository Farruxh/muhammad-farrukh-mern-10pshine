import {Router} from "express"
import {createNotes, getNotes,updateNotes,deleteNotes, getNoteById, getNoteByText} from "../controllers/notes.controller.js"
import { verifyJWT } from "../middleware/auth.middleware.js"

const router = Router()

router.use(verifyJWT)

router.route("/create-notes").post(createNotes)
router.route("/all-notes").get(getNotes)
router.route("/search").get(getNoteByText)
router.route("/:notesId").get(getNoteById).patch(updateNotes).delete(deleteNotes)

export default router

