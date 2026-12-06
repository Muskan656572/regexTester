const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();
// create a transporter to connect to the email service (e.g., Gmail) 
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
});

module.exports = transporter;
