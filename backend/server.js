const express = require('express');

const app = express();
const connectDB = require('./config/db');

const PORT = 5000;

app.use(express.json());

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


const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
