# 🚀 Deployment Guide - Getting to Production

**For:** Deploying your Notion-connected booking platform to Railway

---

## 📚 What's In This Folder?

This folder contains everything you need to deploy the Rebels Academy Booking Platform to production on Railway.

### Files:

1. **RAILWAY_SETUP.md** (15 min read)
   - Step-by-step Railway deployment guide
   - Environment variables setup
   - Production testing
   - Troubleshooting

---

## ✅ Prerequisites

Before deploying, make sure you have:

- ✅ Local setup complete (see `docs/1-setup/`)
- ✅ All tests passing locally
- ✅ Notion integration working locally
- ✅ Railway account created (railway.app)
- ✅ Git repository set up

---

## 🎯 What You'll Deploy

1. **Backend**: Express.js + Notion API integration
2. **Frontend**: React + Vite
3. **Environment Variables**: API keys, database ID, etc.

---

## 📖 Deployment Steps

### Step 1: Prepare for Deployment
- [ ] Verify local build works: `npm run build`
- [ ] All environment variables in `.env`
- [ ] All code committed to git

### Step 2: Deploy to Railway
1. Read `RAILWAY_SETUP.md` completely
2. Follow the step-by-step guide
3. Configure environment variables in Railway dashboard

### Step 3: Verify Deployment
- [ ] Backend is running
- [ ] Frontend is accessible
- [ ] Notion integration works
- [ ] Test booking from live site

---

## ⚙️ Environment Variables for Production

These need to be set in Railway dashboard:

```
NOTION_API_KEY=ntn_xxxxx
NOTION_DATABASE_ID=xxxxx
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=xxxx
NODE_ENV=production
PORT=5000 (Railway will override this)
```

👉 **See RAILWAY_SETUP.md for exact instructions**

---

## 🧪 Testing Production

After deployment:

1. Visit your Railway URL in browser
2. Test the booking form
3. Check Notion database for new entries
4. Test admin endpoints with Bearer token

---

## 🆘 Deployment Issues?

1. Check `RAILWAY_SETUP.md` → Troubleshooting section
2. Check Railway logs (visible in dashboard)
3. Verify environment variables are set correctly
4. Check backend/frontend builds locally first

---

## 📋 Deployment Checklist

Before going live:
- [ ] Read RAILWAY_SETUP.md
- [ ] Created Railway account
- [ ] Deployed backend successfully
- [ ] Deployed frontend successfully
- [ ] Set all environment variables
- [ ] Tested booking form works
- [ ] Tested Notion integration
- [ ] Verified admin endpoints work

---

**Next:** After deployment is successful, share your live URL with users!
