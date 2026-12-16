
import express from "express";
import { summarizeUserNote } from "../controllers/aiController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/notes/:id/summarize",
  protectRoute,
  summarizeUserNote
);

export default router;
