import Note from "../models/Note.js";

export const Getallnotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // newest first
    res.status(200).json(notes);
  } catch (err) {
    console.error("Error in Getallnotes:", err);
    res.status(500).json({ message: "Failed to retrieve notes" });
  }
};

export const GetNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "No Note Found" });
    res.status(200).json(note);
  } catch (err) {
    console.error("Error in GetNoteById:", err);
    res.status(500).json({ message: "Failed to retrieve note" });
  }
};

export const Createnotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });

    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (err) {
    console.error("Error in Createnotes:", err);
    res.status(500).json({ message: "Failed to create note" });
  }
};

export const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { returnDocument: "after" }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(updatedNote);
  } catch (err) {
    console.error("Error while updating:", err);
    if (!res.headersSent) {
      res.status(500).json({ message: "Error while updating note" });
    }
  }
};

export const deleteNotes = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error in deleteNotes:", err);
    res.status(500).json({ message: "Failed to delete note" });
  }
};