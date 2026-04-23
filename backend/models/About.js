const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    sections: [
        {
            title: {
                type: String,
                required: true
            },
            content: {
                type: String,
                required: true
            }
        }
    ],
    skills: {
        type: [String],
        default: []
    }
});

module.exports = mongoose.model('About', aboutSchema);