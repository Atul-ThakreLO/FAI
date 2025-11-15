# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Get Your Free Gemini API Key

1. Go to: https://aistudio.google.com/app/apikey
2. Click "Create API Key" (no credit card needed!)
3. Copy your API key

### Step 2: Add Your API Key

1. Open the `.env.local` file in the root directory
2. Replace `your-gemini-api-key-here` with your actual Gemini API key

```env
GEMINI_API_KEY=AIzaSy...your-actual-key
```

### Step 3: Start the Development Server

```bash
npm run dev
```

Navigate to: http://localhost:3000

## 📝 How to Use

1. **Paste Your Case Study**: In the left panel, paste your case study text
2. **Load It**: Click "Load Case Study" button
3. **Ask Questions**: Start chatting with the AI about your case study!

## 💡 Example Case Study

You can use this sample case study to test:

```
Case Study: Tech Startup Growth

Company XYZ is a SaaS startup that provides project management software.
Founded in 2020, they initially targeted small businesses with 10-50 employees.

Challenges:
- High customer acquisition cost ($500 per customer)
- Churn rate of 15% monthly
- Limited market penetration in their target segment

Solutions Implemented:
1. Introduced a freemium model to reduce acquisition costs
2. Enhanced onboarding process with personalized tutorials
3. Added integration with popular tools (Slack, Google Workspace)

Results after 6 months:
- Customer acquisition cost reduced to $150
- Churn rate decreased to 5% monthly
- Customer base grew from 500 to 2,000 companies
- Monthly recurring revenue increased from $50k to $250k
```

## 🤔 Example Questions to Ask

- "What were the main challenges faced by Company XYZ?"
- "How did they reduce customer acquisition cost?"
- "What was the impact of the freemium model?"
- "Calculate the revenue growth percentage"
- "What integrations did they add?"

## 🔧 Troubleshooting

### API Key Not Working

- Make sure your API key starts with `AIza`
- Check that you copied the entire key
- Restart the dev server after adding the API key

### Chat Not Responding

- Check the browser console for errors
- Ensure you've loaded a case study first
- Verify your internet connection

## 💰 Free Tier Limits

Google Gemini Free Tier includes:

- ✅ **15 requests per minute**
- ✅ **1,500 requests per day**
- ✅ **No credit card required**
- ✅ **No expiration**

This is MORE than enough for development and testing!

## 📚 Need Help?

Check the main README.md for detailed documentation and customization options.
