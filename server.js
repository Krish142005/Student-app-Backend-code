const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// routes
app.use('/api/students', require('./routes/students'));

// server start
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});