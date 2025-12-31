const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const fs = require('fs');

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => { // Changed to async function to use await inside
        console.log("✅ DB connected successfully");

        // Seed Admin User
        const User = require('./models/User');
        const adminExists = await User.findOne({ email: 'admin@example.com' });
        if (!adminExists) {
            const adminUser = new User({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'admin123', // Will be hashed by pre-save hook
                role: 'admin'
            });
            await adminUser.save();
            console.log("👑 Default Admin Created: admin@example.com / admin123");
        }

        // Start server ONLY after DB connects

    })
    .catch((err) => {
        console.error("❌ DB connection failed:", err);
    });


// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/fundraisers', require('./routes/fundraiser'));
app.use('/api/donations', require('./routes/donation'));
app.use('/api/payment', require('./routes/payment'));



app.get('/', (req, res) => {
    res.send('KindRaise API is running...');
});

// Error handling middleware - MUST be the last middleware
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    fs.appendFileSync('server_error.log', `${new Date().toISOString()} - ${err.stack}\n`);
    res.status(500).send('Server Error');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
