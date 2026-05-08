const express = require('express');
const connectDB = require('./config/db.js'); // Connection import kiya
require('dotenv').config();

const app = express();

app.use('/api/blogs', require('./routes/blogRoutes'));

connectDB();

app.use(express.json());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));