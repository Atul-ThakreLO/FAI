# Deployment Guide

## Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js chatbot.

### Prerequisites

- GitHub account
- Vercel account (free at https://vercel.com)
- OpenAI API key

### Steps

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Case Study Chatbot"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**

   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables**

   - In Vercel project settings, go to "Environment Variables"
   - Add: `OPENAI_API_KEY` = `your-actual-api-key`
   - Add to all environments (Production, Preview, Development)

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Your app will be live!

### Auto Deployments

- Every push to `main` branch auto-deploys to production
- Pull requests create preview deployments

## Deploy to Other Platforms

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variable: `OPENAI_API_KEY`

Note: Netlify requires additional configuration for Next.js API routes.

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

CMD ["node", "server.js"]
```

Build and run:

```bash
docker build -t case-study-chatbot .
docker run -p 3000:3000 -e OPENAI_API_KEY=your-key case-study-chatbot
```

### VPS (Digital Ocean, AWS EC2, etc.)

1. **Install Node.js 20+**

   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Clone and Build**

   ```bash
   git clone <your-repo>
   cd fai-chatbot
   npm install
   npm run build
   ```

3. **Set Environment Variable**

   ```bash
   echo "OPENAI_API_KEY=your-key" > .env.local
   ```

4. **Run with PM2**

   ```bash
   npm install -g pm2
   pm2 start npm --name "chatbot" -- start
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx (Optional)**
   Configure reverse proxy to serve on port 80/443

## Environment Variables Reference

| Variable         | Required | Description                                  |
| ---------------- | -------- | -------------------------------------------- |
| `OPENAI_API_KEY` | Yes      | Your OpenAI API key from platform.openai.com |

## Production Checklist

- [ ] Add real OpenAI API key
- [ ] Test with sample case study
- [ ] Enable rate limiting (if needed)
- [ ] Setup monitoring (Vercel Analytics, Sentry, etc.)
- [ ] Configure custom domain (optional)
- [ ] Review CORS settings
- [ ] Setup error tracking

## Cost Estimation

### OpenAI API Costs (GPT-4 Turbo)

- Input: $0.01 per 1K tokens
- Output: $0.03 per 1K tokens

Typical conversation (10 messages):

- ~500 tokens case study + 100 tokens/question = ~3000 tokens input
- ~200 tokens/response = ~2000 tokens output
- Cost: ~$0.09 per conversation

### Hosting Costs

- Vercel: Free tier includes 100GB bandwidth
- Netlify: Free tier includes 100GB bandwidth
- VPS: $5-20/month depending on provider

## Security Best Practices

1. **Never commit `.env.local`** - Already in .gitignore
2. **Use environment variables** - Don't hardcode API keys
3. **Rate limiting** - Implement to prevent abuse
4. **Input validation** - Sanitize user inputs
5. **HTTPS only** - Always use secure connections

## Monitoring

### Vercel Analytics

Add to `app/layout.tsx`:

```typescript
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## Troubleshooting Deployment

### Build Fails

- Check Node.js version (need 18+)
- Run `npm install` locally first
- Check for TypeScript errors

### API Routes Don't Work

- Ensure environment variables are set
- Check API route files are in `/app/api/` folder
- Verify OpenAI API key is valid

### Slow Performance

- Enable edge runtime for API routes
- Implement caching
- Use CDN for static assets

## Support

For issues, check:

- Vercel logs (for deployment issues)
- Browser console (for client errors)
- OpenAI status page (for API issues)
