const {Schema, model} = require('mongoose');
const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    resetPasswordToken: {
        type: String,
        default: null
    },
    resetPasswordExpire: {
        type: Date,
        default: null
    },
    passwordChangedAt: {
    type: Date,
    default: null
    },
    resetPasswordToken: {
    type: String,
    default: null
},

});

module.exports = model('User', userSchema);
