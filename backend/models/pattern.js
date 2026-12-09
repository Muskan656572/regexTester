const mongoose = require('mongoose');
const {Schema, model} = require('mongoose');
const patternSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    flags: {
        type: [String],
        default: []
    },
    regex: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: '',
        trim: true
    },
    testString: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = model('Pattern', patternSchema);
