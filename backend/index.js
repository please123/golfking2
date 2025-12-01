const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/courses', require('./routes/courses'));
app.use('/api/v1', require('./routes/reviews')); // Reviews are mounted at /api/v1 because of the path structure

// Basic route
app.get('/', (req, res) => {
    res.send('Golf King API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
