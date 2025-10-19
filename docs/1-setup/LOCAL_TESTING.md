# 🧪 Local Testing Guide - Testing on Localhost

**For:** Running and testing your Notion booking platform locally before deployment

**Time:** 15-30 minutes for complete testing

---

## ⚡ Quick Start (3 Steps)

### Step 1: Open TWO Terminal Windows
- Terminal 1: For backend
- Terminal 2: For frontend

### Step 2: Start Backend (Terminal 1)
```bash
npm run dev
```
Expected: "Listening on port 5000"

### Step 3: Start Frontend (Terminal 2)
```bash
cd client
npm run dev
```
Expected: "Local: http://localhost:5173/"

✅ **Done!** Visit: http://localhost:5173

---

## 📖 Detailed Testing Steps

### STEP 1: Verify .env File

**Location:** `server/.env`

**Should contain:**
```env
NOTION_API_KEY=ntn_xxxx
NOTION_DATABASE_ID=xxxx
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=yourpassword
PORT=5000
NODE_ENV=development
```

❌ **Missing?** Read: `NOTION_SETUP_GUIDE.md`

---

### STEP 2: Start Backend

**Run:**
```bash
npm run dev
```

**Expected Output:**
```
✓ Server starting...
✓ Listening on port 5000
✓ No errors
```

**If errors appear:**
- ❌ ".env not found" → Create it in server/ directory
- ❌ "Notion connection failed" → Check API key and database ID
- ❌ "Port 5000 in use" → Use `PORT=3333 npm run dev`

Keep this terminal running!

---

### STEP 3: Test Backend Connection

**In a NEW terminal (Terminal 3), run:**
```bash
curl http://localhost:5000/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "notion": {
    "connected": true,
    "database": "Training Bookings"
  }
}
```

**If "connected" is false:**
- ❌ API key or database ID is wrong
- ❌ Database not connected to integration
- 👉 Read: `docs/2-learn/QUICK_TROUBLESHOOTING.md`

**If "connected" is true:**
- ✅ Backend is working!

---

### STEP 4: Start Frontend

**In Terminal 2, run:**
```bash
cd client
npm run dev
```

**Expected Output:**
```
✓ Local: http://localhost:5173/
✓ Press q to quit
```

**If "port already in use":**
```bash
PORT=5174 npm run dev
```

---

### STEP 5: Visit the App

**Open browser to:**
```
http://localhost:5173
```

**You should see:**
- ✓ Rebels Academy booking page
- ✓ Hero section with title
- ✓ Booking form with 4 fields
- ✓ Submit button

---

### STEP 6: Test Booking Form

**Fill out with test data:**
```
Name:             Rafael Weber
Email:            rafael@test.com
Preferred Date:   2025-12-25
Message:          Testing the booking system
```

**Click "Submit"**

**Expected Results:**
- ✅ Form validates
- ✅ Button shows "Loading..."
- ✅ Success message appears
- ✅ Form resets to empty
- ✅ No error in console (F12)

---

### STEP 7: Verify in Notion

**Check your Notion database:**

1. Open Notion
2. Go to "Training Bookings" database
3. Look for new page with:
   - **Name:** Rafael Weber
   - **Email:** rafael@test.com
   - **Preferred Date:** 2025-12-25
   - **Message:** Testing the booking system
   - **Status:** Not started

✅ **If you see all this data: SUCCESS!** 🎉

❌ **If data is missing:**
- Check browser console (F12 → Console)
- Check backend terminal for errors
- Read: `docs/2-learn/QUICK_TROUBLESHOOTING.md`

---

## 🧪 Testing Checklist

Before considering setup complete:

- [ ] Backend starts: `npm run dev`
- [ ] Health endpoint works: `curl http://localhost:5000/health`
- [ ] Notion shows "connected": true
- [ ] Frontend starts: `npm run dev` (in client/)
- [ ] App loads at: http://localhost:5173
- [ ] Form visible and working
- [ ] Can fill form with test data
- [ ] Form submits without errors
- [ ] Success message appears
- [ ] New booking in Notion database
- [ ] All fields populated correctly in Notion
- [ ] Status field shows in Notion

---

## ❌ Troubleshooting

### Problem: "Port 5000 already in use"
**Solution:**
```bash
PORT=3333 npm run dev
```

### Problem: ".env file not found"
**Solution:**
- Create `server/.env` with Notion credentials
- Read: `NOTION_SETUP_GUIDE.md`

### Problem: "Cannot find module"
**Solution:**
```bash
npm install              # root
npm install -w server    # backend
npm install -w client    # frontend
```

### Problem: Notion connection fails
**Solution:** Verify API key
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
     https://api.notion.com/v1/users/me
```
If error: API key is wrong
Read: `docs/2-learn/QUICK_TROUBLESHOOTING.md`

### Problem: Form submits but Notion stays empty
**Solution:** Check both:
- Browser console: F12 → Console tab
- Backend logs: Terminal where you ran `npm run dev`

### Problem: "localhost:5173 refuses to connect"
**Solution:** Check frontend is running
- Terminal 2 should show: "Local: http://localhost:5173/"
- If not: `cd client && npm run dev`

---

## 🚀 Testing Flow Diagram

```
Terminal 1 (Backend)      Terminal 2 (Frontend)
npm run dev          →     cd client && npm run dev
  ↓                           ↓
Port 5000            →       Port 5173
  ↓                           ↓
Backend Running      ←→      Frontend Running
  ↓                           ↓
Listens for API         Renders booking form
requests                at localhost:5173
  ↓                           ↓
  └─────────── USER INTERACTION ────────→
       User fills form → Submits → Backend receives
       Backend creates Notion page → Returns response
       Frontend shows success → Notion updated
```

---

## 💡 Pro Tips

1. **Keep terminals running**
   - Don't interrupt backend or frontend during testing
   - Both will show errors as they happen

2. **Test API directly if form doesn't work**
   ```bash
   curl -X POST http://localhost:5000/api/bookings \
        -H "Content-Type: application/json" \
        -d '{"name":"Test","email":"test@test.com","preferredDate":"2025-12-25","message":"test"}'
   ```

3. **Check browser console for errors**
   - Press F12
   - Go to Console tab
   - Look for red error messages

4. **Hard refresh browser if changes don't appear**
   - Windows/Linux: Ctrl+Shift+R
   - Mac: Cmd+Shift+R

5. **Watch terminal logs**
   - Backend logs show API activity
   - Frontend logs show build changes

---

## ✅ Success Indicators

**Complete local testing is successful when:**

- ✅ Backend running without errors
- ✅ Frontend running without errors
- ✅ Health endpoint shows Notion connected
- ✅ App loads at localhost:5173
- ✅ Form is visible and fillable
- ✅ Form submits successfully
- ✅ Success message appears
- ✅ New booking in Notion database
- ✅ All data fields correct in Notion

**= READY FOR DEPLOYMENT! 🚀**

---

## 📝 Common Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start backend on port 5000 |
| `cd client && npm run dev` | Start frontend on port 5173 |
| `PORT=3333 npm run dev` | Start backend on different port |
| `curl http://localhost:5000/health` | Test backend health |
| `npm install` | Install all dependencies |
| `npm run build` | Build for production |

---

## 🎯 Next Steps

1. ✅ Complete all testing steps above
2. ✅ Verify all tests pass locally
3. 📖 Read: `docs/3-deploy/RAILWAY_SETUP.md`
4. 🚀 Deploy to Railway
5. 🎉 Share your live URL!

---

**Happy testing! 🧪**
