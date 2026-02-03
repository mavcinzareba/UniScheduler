const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
    equipment: [{
        type: String, 
    }],
    status: {
        type: String,
        enum: ['available', 'maintenance'],
        default: 'available',
    },
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);