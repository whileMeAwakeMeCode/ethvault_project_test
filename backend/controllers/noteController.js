const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

let notes = []; // { id, addTime, text, status, lastModified? }[]
let nextNoteId = 1;

const db = {
    findOne: async id => notes.find(note => note.id === parseInt(id)),
    createNote: async(text) => {
        const now = Date.now();
        const note = { id: nextNoteId++, addTime: now, text };
        notes.push(note);
        return note;
    },
    updateNote: async id => {
        const updatedNotes = notes.map(n => (
            n.id === parseInt(id)
            ? {...n, lastModified: Date.now()}
            : n
        ))
        notes = updatedNotes;
    },
    deleteNote: async id => {
        const updatedNotes = notes.filter(n => n.id !== parseInt(id));
        notes = updatedNotes;
    }
}


// Create New Note
exports.createNote = asyncErrorHandler(async (req, res, next) => {
    const { text } = req.body;

    if (!text?.length) {
        return next(new ErrorHandler("Invalid Note", 400));
    }

    const note = await db.createNote(text);  

    console.log('* A NEW NOTE HAS BEEN CREATED *', JSON.stringify(note));

    res.status(201).json({
        success: true,
        note,
    });
});

// Get Single Note
exports.getNote = asyncErrorHandler(async (req, res, next) => {
    const note = await db.findOne(req.params.id);

    if (!note) {
        return next(new ErrorHandler(`NoteId ${req.params.id} Not Found`, 404));
    }

    console.log('* A NOTE HAS BEEN FOUND *', JSON.stringify(note));

    res.status(200).json({
        success: true,
        note,
    });
});

// Get All Notes ---ADMIN
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
    const totalNotes = notes.length;

    if (!totalNotes) {
        return next(new ErrorHandler("Notes Not Found", 404));
    }

    console.log(`* ALL NOTES (total: ${totalNotes}) *`, JSON.stringify(notes));

    res.status(200).json({
        success: true,
        notes,
        totalNotes,
    });
});

// Update Note
exports.updateNote = asyncErrorHandler(async (req, res, next) => {
    const { id } = req.params;
    const note = await db.findOne(id);
    if (!note) {
        return next(new ErrorHandler("Note Not Found", 404));
    }

    await db.updateNote(id);

    console.log(`* NOTE ID ${id} HAS BEEN UPDATED *`);

    res.status(200).json({
        success: true,
    });
});

// Delete Note
exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
    const { id } = req.params;

    const note = await db.findOne(id);
    if (!note) {
        return next(new ErrorHandler("Note Not Found", 404));
    }
    await db.deleteNote(id);

    console.log(`* NOTE ID ${id} HAS BEEN REMOVED *`);

    res.status(200).json({
        success: true,
    });
});
