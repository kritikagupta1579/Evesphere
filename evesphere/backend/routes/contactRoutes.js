const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Submit a new contact message
router.post('/submit', async (req, res) => {
  try {
    console.log('Received contact form submission:', req.body);
    
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      console.log('Missing required fields:', { name, email, subject, message });
      return res.status(400).json({ 
        message: 'All fields are required',
        missingFields: {
          name: !name,
          email: !email,
          subject: !subject,
          message: !message
        }
      });
    }

    // Create new contact message
    const contactMessage = new Contact({
      name,
      email,
      subject,
      message
    });

    console.log('Attempting to save contact message to database...');
    try {
      await contactMessage.save();
      console.log('Contact message saved successfully:', contactMessage);
      
      res.status(201).json({ 
        message: 'Message sent successfully',
        contact: {
          id: contactMessage._id,
          name: contactMessage.name,
          email: contactMessage.email,
          subject: contactMessage.subject
        }
      });
    } catch (saveError) {
      console.error('Error saving to database:', saveError);
      throw saveError;
    }
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({ 
      message: 'Error submitting message', 
      error: error.message,
      stack: error.stack
    });
  }
});

// Get all contact messages (protected route)
router.get('/messages', async (req, res) => {
  try {
    console.log('Fetching all contact messages...');
    const messages = await Contact.find().sort({ createdAt: -1 });
    console.log('Found messages:', messages.length);
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ 
      message: 'Error fetching messages', 
      error: error.message
    });
  }
});

module.exports = router; 