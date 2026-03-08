const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title for the note'],
        trim: true,
        maxLength: [100, 'Title cannot exceed 100 characters']
    },
    content: {
        type: String,
        required: [true, 'Please provide content for the note'],
        maxLength: [1000, 'Content cannot exceed 1000 characters']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updateAt: {
        type: Date,
        default: Date.now
    }
});

let notes = [];
let idCounter = 1;

// Export as object to allow mutation
module.exports = { notes, idCounter, noteSchema };