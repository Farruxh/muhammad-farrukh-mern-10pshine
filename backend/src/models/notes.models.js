import mongoose from "mongoose";
const notesSchema = new mongoose.Schema(
    { 
    content: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
    },
    {timestamps: true}
);
export const Notes = mongoose.model('Notes', notesSchema);