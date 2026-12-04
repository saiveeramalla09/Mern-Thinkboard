import express from "express"
import { Getallnotes, Createnotes , updateNotes , deleteNotes, GetNoteById} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", Getallnotes);
router.get("/:id", GetNoteById);
router.post("/",Createnotes)
router.put("/:id",updateNotes);
router.delete("/:id",deleteNotes);


export default router;