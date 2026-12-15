import express from "express"
import { Getallnotes, Createnotes , updateNotes , deleteNotes, GetNoteById} from "../controllers/notesController.js";
import { protectRoute } from "../middleware/authMiddleware.js";


const router = express.Router();


router.get("/", protectRoute, Getallnotes);

router.get("/:id", protectRoute, GetNoteById);

router.post("/", protectRoute, Createnotes);

router.put("/:id", protectRoute, updateNotes);

router.delete("/:id", protectRoute, deleteNotes);



export default router;