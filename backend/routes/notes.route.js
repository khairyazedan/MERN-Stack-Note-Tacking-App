import express from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  updateNote,
  getOneNote
} from "../controllers/notes.controller.js";
const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getOneNote);


router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;
