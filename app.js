require('dotenv').config();
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');

// Validate required environment variables
if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY environment variable is required');
}

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

// Create HTTP server
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// REST endpoint for messages
app.post('/api/messages', async (req, res) => {
    try {
        const userMessage = req.body.text || 'Hello';
        
        console.log('User message:', userMessage);
        
        const response = await anthropic.messages.create({
            model: 'claude-haiku-4-5',
            max_tokens: 1024,
            messages: [
                {
                    role: 'user',
                    content: userMessage
                }
            ]
        });

        const botResponse = response.content[0].text;
        console.log('Bot response:', botResponse);
        
        res.json({
            success: true,
            message: botResponse,
            userMessage: userMessage
        });
    } catch (error) {
        console.error('Error processing message:', error.message);
        res.status(500).json({
            success: false,
            error: error.message || 'An error occurred while processing your request.'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// Start server
const PORT = process.env.PORT || 3978;
app.listen(PORT, () => {
    console.log(`Bot server is running on port ${PORT}`);
    console.log(`Send POST requests to http://localhost:${PORT}/api/messages`);
});

module.exports = { app };