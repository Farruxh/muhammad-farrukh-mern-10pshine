import { getAllNotes } from "../pages/user/Home"

export async function notesLoader(){
    const notes = await getAllNotes()
    return notes
}