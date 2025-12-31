const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const testConnection = async () => {
    try {
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        await mongoose.connect(uri);
        console.log("DB Connected Successfully!");
        const User = require('../models/User'); // Fixed path
        const newUser = new User({
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123'
        });
        await newUser.save();
        console.log("User saved successfully");
        process.exit(0);
    } catch (err) {
        console.error("DB Connection Failed:", err);
        process.exit(1);
    }
};

testConnection();
