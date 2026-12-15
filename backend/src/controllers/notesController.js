import Note from "../models/Note.js";


export const Getallnotes = async (req, res) => {
  try {
    const notes = await Note.find({user: req.user.userId,}).sort({ createdAt: -1 }); // newest first
    res.status(200).json(notes);
  } catch (err) {
    console.error("Error in Getallnotes:", err);
    res.status(500).json({ message: "Failed to retrieve notes" });
  }
};

export const GetNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({_id: req.params.id,user: req.user.userId,});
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
    const newNote = new Note({
    title,
    content,
    user: req.user.userId,
    });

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
    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
      },
      {
        title,
        content,
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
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
    const deletedNote = await Note.findOneAndDelete({_id: req.params.id,user: req.user.userId,});

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error in deleteNotes:", err);
    res.status(500).json({ message: "Failed to delete note" });
  }
};