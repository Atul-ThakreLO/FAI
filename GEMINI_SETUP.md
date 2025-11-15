# How to Get Your Free Gemini API Key

## Step-by-Step Guide

### 1. Go to Google AI Studio

Visit: **https://aistudio.google.com/app/apikey**

### 2. Sign In

- Use your Google account to sign in
- Any Gmail account works!

### 3. Create API Key

- Click on **"Create API Key"** button
- Choose "Create API key in new project" (recommended)
- Or select an existing Google Cloud project if you have one

### 4. Copy Your API Key

- Your API key will be displayed (starts with `AIza...`)
- Click the **Copy** button
- Keep this key secure!

### 5. Add to Your Project

Open `.env.local` in your project and paste the key:

```env
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### 6. Restart Dev Server

If the dev server is running, restart it:

```bash
# Press Ctrl+C to stop, then:
npm run dev
```

## ✅ You're Done!

Your chatbot is now ready to use with Google Gemini AI!

## Free Tier Details

### What You Get (FREE):

- ✅ 15 requests per minute (RPM)
- ✅ 1,500 requests per day (RPD)
- ✅ 1 million tokens per minute (TPM)
- ✅ No credit card required
- ✅ Never expires

### Available Models:

- **gemini-1.5-flash** (Fast, default)
- **gemini-1.5-pro** (More advanced reasoning)
- **gemini-1.0-pro** (Older, still good)

### Rate Limits:

- If you exceed limits, you'll get a 429 error
- Wait a minute and try again
- For production, consider upgrading to paid tier

## Security Tips

🔒 **Keep Your API Key Secret:**

- Never commit `.env.local` to git (already in .gitignore)
- Don't share your API key publicly
- Regenerate if accidentally exposed

## Troubleshooting

### "API key not valid" Error

- Check that you copied the entire key
- Make sure there are no extra spaces
- Try regenerating the key

### "Quota exceeded" Error

- You've hit the free tier limit
- Wait a few minutes and try again
- Check usage at: https://aistudio.google.com/app/apikey

### Can't Access Google AI Studio

- Make sure you're signed in to a Google account
- Try using a different browser
- Clear browser cache and cookies

## Need Help?

- Google AI Studio: https://aistudio.google.com
- Gemini API Docs: https://ai.google.dev/docs
- Check project README.md for more info

---

**Happy Coding! 🚀**
