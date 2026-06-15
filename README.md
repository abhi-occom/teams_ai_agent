# Teams AI Agent

A Microsoft Teams bot powered by Anthropic's Claude AI. This agent provides intelligent conversational capabilities through a REST API interface.

## 📋 Overview

This project implements a Teams bot that leverages the Claude AI model from Anthropic to provide intelligent responses to user messages. The bot runs as an Express.js server and exposes REST endpoints for message processing.

## ✨ Features

- **AI-Powered Responses**: Integrates with Anthropic's Claude AI (Haiku model)
- **REST API**: Simple HTTP endpoints for sending and receiving messages
- **Error Handling**: Comprehensive error handling and validation
- **Health Monitoring**: Built-in health check endpoint
- **Environment Configuration**: Secure credential management with environment variables
- **Logging**: Console logging for debugging and monitoring

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js 4.22.2
- **AI Provider**: Anthropic SDK (@anthropic-ai/sdk ^0.104.1)
- **Bot Framework**: Microsoft Bot Builder SDK 4.23.3
- **Configuration**: dotenv 17.4.2

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Anthropic API Key

### Setup Steps

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd teams_ai_agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment configuration**
   Create a `.env` file in the project root:
   ```env
   ANTHROPIC_API_KEY=your_api_key_here
   PORT=3978
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on the configured PORT (default: 3978).

## 🚀 API Endpoints

### Send Message
**POST** `/api/messages`

Sends a message to Claude AI and receives a response.

**Request Body:**
```json
{
  "text": "Your message here"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "AI response here",
  "userMessage": "Your message here"
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Error description"
}
```

**Status Codes:**
- `200 OK` - Message processed successfully
- `500 Internal Server Error` - Error processing message

### Health Check
**GET** `/health`

Verifies the bot server is running.

**Response:**
```json
{
  "status": "ok"
}
```

**Status Code:**
- `200 OK` - Server is healthy

## 💻 Usage Examples

### Using cURL
```bash
curl -X POST http://localhost:3978/api/messages \
  -H "Content-Type: application/json" \
  -d '{"text": "What is the weather like?"}'
```

### Using JavaScript/Fetch
```javascript
const response = await fetch('http://localhost:3978/api/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: 'Hello, how can you help me?'
  })
});

const data = await response.json();
console.log(data.message);
```

### Using Python
```python
import requests

response = requests.post(
    'http://localhost:3978/api/messages',
    json={'text': 'Tell me a joke'}
)

print(response.json()['message'])
```

## 🔐 Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `ANTHROPIC_API_KEY` | Yes | - | API key for Anthropic Claude |
| `PORT` | No | 3978 | Server port |

## 📋 Project Structure

```
teams_ai_agent/
├── app.js              # Main application file
├── package.json        # Project dependencies and scripts
├── README.md          # This file
└── .env               # Environment variables (not included in repo)
```

## 🔄 Workflow

1. Client sends a message via POST to `/api/messages`
2. Express server receives the request
3. Message is validated and extracted
4. Anthropic SDK sends message to Claude AI
5. Claude processes and responds
6. Response is sent back to client
7. Errors are caught and handled gracefully

## 📝 Configuration Notes

- The bot uses Claude Haiku model (`claude-haiku-4-5`) for faster, lightweight responses
- Maximum token limit is set to 1024 for responses
- Environment variables are loaded from `.env` file using dotenv
- API key validation occurs on application startup

## 🛡️ Security Considerations

- Never commit `.env` file to version control
- Keep your `ANTHROPIC_API_KEY` secret and secure
- Use environment variables for all sensitive data
- Consider implementing request authentication for production
- Add rate limiting for public endpoints
- Validate and sanitize user inputs

## 🐛 Troubleshooting

### Missing API Key Error
```
Error: ANTHROPIC_API_KEY environment variable is required
```
**Solution**: Ensure `ANTHROPIC_API_KEY` is set in your `.env` file.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3978
```
**Solution**: Change PORT in `.env` or kill the process using port 3978.

### Connection Refused
**Solution**: Verify the server is running and accessible at the correct address and port.

## 📚 Dependencies

- **@anthropic-ai/sdk**: Official Anthropic API client
- **botbuilder**: Microsoft Bot Builder framework
- **express**: Web application framework
- **dotenv**: Environment variable management

## 🔄 Development

### Running in Development Mode
```bash
npm run dev
```
This uses nodemon to automatically restart the server on file changes.

### Logging
The application logs:
- User messages received
- Bot responses generated
- Errors encountered

All logs are printed to console.

## 📦 Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload

## 🚀 Deployment

For production deployment:

1. Set up environment variables securely
2. Use a process manager (PM2, Forever, etc.)
3. Configure HTTPS/SSL
4. Set up logging and monitoring
5. Implement rate limiting and authentication
6. Use a reverse proxy (nginx, Apache)

## 📄 License

License information to be determined by project owner.

## 🤝 Contributing

Contributions are welcome! Please ensure:
- Code follows project standards
- All dependencies are documented
- Environment setup is clear

## ❓ Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check environment variable configuration
4. Verify Anthropic API key validity

---

**Last Updated**: 2024
**Status**: Active Development