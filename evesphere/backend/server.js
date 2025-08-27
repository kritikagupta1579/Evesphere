const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const userRoutes = require('./routes/userRoutes');
const contactRoutes = require('./routes/contactRoutes');

// Debug environment variables
console.log('Current working directory:', process.cwd());
const envPath = path.join(__dirname, '.env');
console.log('Looking for .env file at:', envPath);

// Check if .env file exists
if (fs.existsSync(envPath)) {
    console.log('.env file exists');
    console.log('File contents:', fs.readFileSync(envPath, 'utf8'));
} else {
    console.log('.env file does not exist');
}

// Load environment variables
if (fs.existsSync('.env')) {
    dotenv.config();
    console.log('Environment variables loaded:', process.env);
}

console.log('Starting server...');
console.log('Environment variables loaded:', {
    MONGODB_URI: process.env.MONGODB_URI ? 'Set' : 'Not set',
    PORT: process.env.PORT
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/contact', contactRoutes);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    console.error('MONGODB_URI is not defined in environment variables');
    process.exit(1);
}

console.log('Attempting to connect to MongoDB...');
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log('Successfully connected to MongoDB');
        console.log('Database:', mongoose.connection.db.databaseName);
        
        // Test the connection by creating a test document
        const Contact = require('./models/Contact');
        const testContact = new Contact({
            name: 'Test User',
            email: 'test@example.com',
            subject: 'Test Message',
            message: 'This is a test message to verify database connection'
        });
        
        return testContact.save();
    })
    .then(() => {
        console.log('Test contact message saved successfully');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
        console.error('Connection string used:', MONGODB_URI);
        process.exit(1);
    });

// Start server
const PORT = process.env.PORT || 1972;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 