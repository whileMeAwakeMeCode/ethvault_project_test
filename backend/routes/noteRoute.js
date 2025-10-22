const express = require("express");
const {
  createNote,
  getNote,
  getAllNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

router
  .route("/notes")
  .post(createNote)
  .get(getAllNotes);

router
  .route("/notes/:id")
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote);

module.exports = router;
