require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const patternRoutes = require('./routes/patternRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const app = express();
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

const connectDB = require('./config/db');


app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/patterns', patternRoutes);

const PORT = process.env.PORT || 5000;



app.get('/', (req, res) => {
    res.send('Regex Tester Backend is Running!');
});


app.get('/api/test', (req, res) => {
    res.json({
        message: 'Regex Tester API is working!',
        status: 'success'
    });
});


app.post('/api/test', (req, res) => {
    const receivedData = req.body;

    res.json({
        message: 'Data received successfully!',
        data: receivedData
    });
});
app.use(errorMiddleware);

const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        console.error('JWT_SECRET is missing in environment variables!');
        process.exit(1);
    }
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
