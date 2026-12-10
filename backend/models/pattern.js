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
        trim: true,
        minlength: [2, 'Pattern name must be at least 2 characters long!']
    },
    flags: {
        type: [{
            type: String,
            enum: ['g', 'i', 'm', 's', 'u']
        }],
        default: [],
        validate: {
            validator: function (flags) {
                return new Set(flags).size === flags.length;
            },
            message: 'Duplicate regex flags are not allowed!'
        }
    },
    regex: {
        type: String,
        required: true,
        trim: true,
        minlength: [1, 'Regex pattern cannot be empty!']
    },
    description: {
        type: String,
        default: '',
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters!']
    },
    testString: {
        type: String,
        default: '',
        maxlength: [10000, 'Test string cannot exceed 10000 characters!']
    }
}, {
    timestamps: true
});

module.exports = model('Pattern', patternSchema);
