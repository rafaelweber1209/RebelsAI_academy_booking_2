# Railway Deployment Guide

Deploy RebelsAI Academy booking platform to Railway in 10 minutes!

## What is Railway?

Railway is a simple, modern way to deploy web applications. It's free to start, integrates with GitHub, and auto-deploys on every push.

## Prerequisites

- GitHub account with the repo pushed
- Railway account (free tier available)
- Notion API credentials (from development setup)

## Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Click "Create New Project"
3. Select "Deploy from GitHub repo"
4. Authenticate with GitHub and select your `rebels-academy` repo

## Step 2: Configure Build Settings

Railway should auto-detect the Node.js environment. Verify:

### Build Command
```bash
npm run build
```

### Start Command
```bash
npm run start
```

If these aren't auto-detected, add them in Railway's project settings.

## Step 3: Set Environment Variables

In Railway dashboard, go to **Variables** and add:

```
NOTION_API_KEY=ntn_QTc13681682944dWVwsirbNm6AHvXeg5uaPYGnK9XpjfMg
NOTION_DATABASE_ID=290000d0-c412-8062-ad5e-fe386334f025
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=SecurePassword123
PORT=3000
NODE_ENV=production
```

**Important**: Railway will assign `PORT` automatically. You can remove it or set to 3000.

## Step 4: Deploy

1. Click "Deploy" button
2. Railway builds and deploys your app (takes 2-3 minutes)
3. Once deployed, you'll get a Railway URL like: `https://rebels-booking-xyz.railway.app`

## Step 5: Test Production

### Health Check
```bash
https://rebels-booking-xyz.railway.app/health
```

Should show Notion connection status.

### Frontend
Visit: `https://rebels-booking-xyz.railway.app`

You should see the booking platform!

### Test Booking
1. Fill out the booking form
2. Submit
3. Check your Notion database - booking should appear!

## Custom Domain (Optional)

To use your own domain (e.g., `rebelsai.com`):

1. In Railway dashboard, go to **Settings**
2. Add **Custom Domain**
3. Update your DNS records pointing to Railway
4. Railway handles SSL certificate automatically

## Environment Variables Reference

| Variable | Value | Required |
|----------|-------|----------|
| `NOTION_API_KEY` | Your Notion API token | Yes |
| `NOTION_DATABASE_ID` | Your database ID | Yes |
| `ADMIN_EMAIL` | Admin email for API auth | Yes |
| `ADMIN_PASSWORD` | Admin password for API auth | Yes |
| `PORT` | Auto-assigned by Railway | No |
| `NODE_ENV` | `production` | Yes |
| `VITE_API_URL` | Leave empty (uses default) | No |

## Auto-Deploy

After initial setup:

1. Make changes locally
2. Push to GitHub (`git push origin main`)
3. Railway auto-detects the push and rebuilds
4. Your site updates automatically (usually within 1-2 minutes)

No manual redeployment needed!

## Monitoring & Logs

In Railway dashboard:

- **Logs**: Real-time server logs (check for errors)
- **Metrics**: CPU, memory, network usage
- **Build History**: Past deployments

### View Logs
```bash
railway logs --follow
```

(If you install Railway CLI locally)

## Troubleshooting

### Build Fails
Check logs in Railway dashboard. Common issues:
- Missing environment variables
- Node.js version mismatch (Railway uses latest)
- Dependency installation failures

### App Runs But Shows 404
- Verify `npm run start` command is correct
- Check that client build is being served

### Notion Connection Error
- Verify `NOTION_API_KEY` in Railway variables
- Verify `NOTION_DATABASE_ID` is correct
- Check that API key has database access in Notion

### "Port already in use"
Railway manages ports automatically. This shouldn't happen. If it does:
- Check logs for port conflicts
- Restart the deployment

## Advanced: Railway CLI

For local development/deployment management:

```bash
# Install
npm install -g @railway/cli

# Login to Railway
railway login

# Link local repo to Railway project
railway link

# View logs locally
railway logs --follow

# Deploy from CLI
railway up
```

## Scaling & Costs

Railway free tier includes:
- $5 monthly credit
- Generous resource limits for small apps
- Auto-scales on demand

For high traffic:
- Upgrade to paid plan ($5+/month)
- Set up load balancing
- Consider Railway + CDN setup

## Next Steps

1. Test all features in production
2. Monitor logs for errors
3. Gather customer feedback
4. Plan Phase 2 features (email notifications, etc.)
5. Consider custom domain setup

## Support

- Railway docs: https://docs.railway.app
- GitHub integration help: https://docs.railway.app/deploy/github
- Notion API docs: https://developers.notion.com

## Rollback

If something breaks:

1. Go to Railway dashboard
2. Click **Build History**
3. Select previous build
4. Click **Redeploy**

Instant rollback! Your app reverts to the previous version.
