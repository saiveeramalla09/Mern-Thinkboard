import mongoose from "mongoose";
import Note from "../models/Note.js";
import summarizeNote from "../services/aiService.js";

export const summarizeUserNote = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID"
      });
    }

    // Fetch only the authenticated user's note
    const note = await Note.findOne({
      _id: id,
      user: req.user.userId
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    // Generate AI summary
    const summary = await summarizeNote(
      note.title,
      note.content
    );

    return res.status(200).json({
      message: "Summary generated successfully",
      summary
    });

  } catch (error) {
    console.error("AI summarization error:", error.message);

    if (error.message === "GEMINI_API_KEY is not configured") {
      return res.status(500).json({
        message: "AI service is not configured"
      });
    }

    return res.status(502).json({
      message: "Failed to generate summary. Please try again."
    });
  }
};
