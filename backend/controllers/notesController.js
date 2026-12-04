import Note from "../models/Note.js";


export const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const createNote = async (req, res) => {
  try {
        const { title, content } = req.body;
        const newNote = new Note({
            title,
            content,
        });
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updateNote = async (req, res) => {
  res.status(200).send("Note updated");
}

export const deleteNote = async (req, res) => {
  res.status(200).send("Note deleted");
}