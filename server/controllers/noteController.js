const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');
const notesModel = require('../models/noteModel');
const { notes } = notesModel;

// Create Note
exports.createNote = asyncErrorHandler(async (req, res, next) => {
    console.log('=== CREATE NOTE REQUEST ===');
    console.log('Request body:', req.body);
    console.log('Title:', req.body.title);
    console.log('Content:', req.body.content);
    
    const { title, content } = req.body;

    if(!title || !content) {
        console.log('VALIDATION FAILED: Missing title or content');
        return next(new ErrorHandler('Please provide both title and content', 400));
    }

    const note = {
        id: notesModel.idCounter++,
        title,
        content,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    notes.push(note);
    
    console.log('NOTE CREATED SUCCESSFULLY:', note);
    console.log('TOTAL NOTES:', notes.length);

    res.status(201).json({
        success: true, 
        message: 'Note created successfully',
        note
    })
});


// Get All Notes
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
    res.status(200).json({
        success: true,
        notes,
        count: notes.length
    });
});

// Get Single Note by ID
exports.getSingleNote = asyncErrorHandler(async (req, res, next) => {
    const {id} = req.params;
    const note = notes.find(note => note.id === parseInt(id));

    if(!note) {
        return next(new ErrorHandler('Note not found', 404));
    }

    res.status(200).json({
        success: true, 
        note
    })
});

// Update Note by ID
exports.updateNote = asyncErrorHandler(async (req, res, next) => {
    const {id} = req.params;
    const {title, content} = req.body;

    const note = notes.find(note => note.id === parseInt(id));

    if(!note) {
        return next(new ErrorHandler('Note not found', 404));
    }

    if(!title || !content) {
        return next(new ErrorHandler('Please provide both title and content', 400));
        
    }

    note.title = title;
    note.content = content;
    note.updatedAt = new Date();

    res.status(200).json({
        success: true,
        message: 'Note updated successfully',
        note
    })
});

// Delete Note by ID
exports.deleteNote = asyncErrorHandler(async(req, res, next) => {
    console.log('=== DELETE NOTE REQUEST ===');
    console.log('Request params:', req.params);
    console.log('Current notes:', notes);
    
    const {id} = req.params;
    
    if(!id) {
        return next(new ErrorHandler('Please provide note ID', 400));
    }
    
    const noteIndex = notes.findIndex(note => note.id === parseInt(id));
    console.log('Note index found:', noteIndex);
    
    if(noteIndex === -1) {
        return next(new ErrorHandler('Note not found', 404));
    }
    
    const deletedNote = notes.splice(noteIndex, 1)[0];
    
    console.log('NOTE DELETED:', deletedNote);
    console.log('TOTAL NOTES:', notes.length);

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully',
        note: deletedNote
    });
})
