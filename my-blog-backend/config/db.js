const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // process.env.MONGO_URI aapki .env file se link uthayega
        await mongoose.connect(process.env.MONGO_URI);
        console.log("====================================");
        console.log("✅ Huraay! MongoDB Atlas Connected!");
        console.log("====================================");
    } catch (err) {
        console.error("❌ Connection Failed:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;