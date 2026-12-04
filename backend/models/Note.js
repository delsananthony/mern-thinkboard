import mongoose from "mongoose";

// create a schema for the Note model
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    },
    {timestamps: true}
);

// create a model for the Note schema
const Note = mongoose.model("Note", noteSchema);

export default Note;