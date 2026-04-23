const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    github: {
        type: String,
        default: '#'
    },
    linkedin: {
        type: String,
        default: '#'
    }
});

module.exports = mongoose.model('Contact', contactSchema);