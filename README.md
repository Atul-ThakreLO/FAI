# Case Study Chatbot

An AI-powered chatbot built with Next.js that allows users to upload case studies and ask questions about them using Google Gemini AI.

## Features

- 📄 **Case Study Upload**: Paste your case study text directly into the interface
- 💬 **AI-Powered Chat**: Ask questions about the case study and get intelligent responses
- 🔄 **Streaming Responses**: Real-time streaming of AI responses for better UX
- 🌓 **Dark Mode Support**: Automatic dark mode based on system preferences
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean and intuitive interface with Tailwind CSS
- 🆓 **Completely Free**: Uses Google Gemini's free tier (no credit card required!)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your Free Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Get API Key" or "Create API Key"
3. Copy your API key

### 3. Configure Gemini API Key

Open the `.env.local` file in the root directory and add your Gemini API key:

```env
GEMINI_API_KEY=your-gemini-api-key-here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Load a Case Study**:

   - Paste your case study text in the left panel
   - Click "Load Case Study" to start

2. **Ask Questions**:

   - Type your questions in the chat input
   - The AI will respond based on the case study context
   - Responses stream in real-time

3. **Manage Your Session**:
   - Click "Clear Chat" to reset the conversation
   - Click the trash icon to load a new case study

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI**: React 19, Tailwind CSS
- **AI**: Google Gemini 1.5 Flash (Free Tier)
- **Icons**: Lucide React
- **Language**: TypeScript

## Gemini Free Tier Benefits

✅ **Completely Free** - No credit card required
✅ **Generous Limits** - 15 requests per minute, 1,500 requests per day
✅ **Fast & Intelligent** - Gemini 1.5 Flash model
✅ **No Expiration** - Free tier doesn't expire

## Project Structure

```
fai-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API endpoint for chat
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ChatInterface.tsx     # Main chat UI component
├── .env.local               # Environment variables (create this)
└── package.json
```

## API Endpoints

### POST `/api/chat`

Handles chat requests with streaming responses.

**Request Body:**

```json
{
  "messages": [{ "role": "user", "content": "Your question" }],
  "caseStudy": "The case study text..."
}
```

**Response:** Streaming text response from OpenAI

## Customization

### Change AI Model

Edit `/app/api/chat/route.ts`:

```typescript
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
// Change to "gemini-1.5-pro" for more advanced reasoning (slower, same free tier)
```

### Adjust System Prompt

Edit the `systemMessage` in `/app/api/chat/route.ts` to customize AI behavior.

### Modify UI Colors

Edit `/components/ChatInterface.tsx` to customize the color scheme using Tailwind classes.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your `GEMINI_API_KEY` environment variable in Vercel project settings
4. Deploy!

## Environment Variables Reference

| Variable         | Required | Description                                         |
| ---------------- | -------- | --------------------------------------------------- |
| `GEMINI_API_KEY` | Yes      | Your Google Gemini API key from aistudio.google.com |

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
