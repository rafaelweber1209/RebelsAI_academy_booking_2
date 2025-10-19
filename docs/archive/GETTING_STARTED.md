# Getting Started - RebelsAI Academy Booking Platform

This guide walks you through the complete setup and testing process.

## Pre-Flight Checklist

Before starting, make sure you have:

- [ ] Node.js 18+ installed
- [ ] npm 9+ installed
- [ ] Access to your Notion workspace
- [ ] The Notion API credentials (from the spec)
- [ ] About 10-15 minutes of free time

## Step 1: Verify Notion Setup (5 minutes)

**Goal**: Confirm your Notion database is accessible

1. Go to Notion workspace
2. Create or verify you have a database called "Training Bookings"
3. Database should have these columns:
   - [ ] Name (Title)
   - [ ] Email (Email)
   - [ ] Preferred Date (Date)
   - [ ] Message (Rich Text)
   - [ ] Status (Select - with option "Not started")
   - [ ] Assigned Trainer (Select - optional)
   - [ ] Assigned Intake (Select - optional)
   - [ ] Notes (Rich Text - optional)

**Notion Credentials** (from spec - already configured):
```
API Key: ntn_QTc13681682944dWVwsirbNm6AHvXeg5uaPYGnK9XpjfMg
Database ID: 290000d0-c412-8062-ad5e-fe386334f025
```

If these don't work with your database, you'll see an error on health check.

## Step 2: Install & Setup (3 minutes)

### 2a. Install Dependencies

Navigate to project root:
```bash
cd "/Users/rafaelweber/Downloads/Rebels Academy platform"
```

Install all dependencies:
```bash
npm install
```

This will install:
- Backend: Express, TypeScript, Notion client, Zod, etc.
- Frontend: React, Vite, Tailwind, React Hook Form, etc.
- Root: concurrently (to run both at once)

**Expected**: Should take 1-3 minutes. Look for "added X packages" at the end.

### 2b. Create .env File

The `.env.example` file is already created. Copy it:

```bash
cp .env.example .env
```

Verify `.env` contains:
```env
NOTION_API_KEY=ntn_QTc13681682944dWVwsirbNm6AHvXeg5uaPYGnK9XpjfMg
NOTION_DATABASE_ID=290000d0-c412-8062-ad5e-fe386334f025
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=SecurePassword123
PORT=5000
NODE_ENV=development
```

These credentials should already be there from `.env.example`.

## Step 3: Start Development Server (2 minutes)

### 3a. Start Both Backend & Frontend

```bash
npm run dev
```

This runs:
- **Backend**: Express server on http://localhost:5000
- **Frontend**: Vite dev server on http://localhost:5173

**Expected output**:
```
> rebels-booking-platform@1.0.0 dev
> concurrently "npm run dev -w server" "npm run dev -w client"

[0] 🚀 Server running at http://localhost:5000
[0] 📝 API: http://localhost:5000/api/bookings
[0] ❤️ Health check: http://localhost:5000/health

[1]   VITE v5.0.2  ready in 123 ms
[1]   ➜  Local:   http://localhost:5173/
[1]   ➜  press h to show help
```

If you see errors, check the troubleshooting section below.

## Step 4: Test Notion Connection (2 minutes)

**Goal**: Verify the backend can connect to Notion

### 4a. Health Check

Open in a new terminal (keep dev server running):

```bash
curl http://localhost:5000/health
```

**Expected response**:
```json
{
  "status": "ok",
  "timestamp": "2025-10-19T14:30:45.123Z",
  "notion": "✅ Connected"
}
```

### 4b: If It Shows Error

If you see `"notion": "❌ Error..."`

**Troubleshooting**:

1. **Check your .env file**:
   ```bash
   cat .env | grep NOTION
   ```
   - Verify `NOTION_API_KEY` starts with `ntn_`
   - Verify `NOTION_DATABASE_ID` matches your database

2. **Test Notion API key manually**:
   ```bash
   curl -H "Authorization: Bearer ntn_QTc13681682944dWVwsirbNm6AHvXeg5uaPYGnK9XpjfMg" \
     https://api.notion.com/v1/users/me
   ```
   Should return user info, not error.

3. **Check if database exists**:
   - Go to Notion workspace
   - Confirm "Training Bookings" database exists
   - Copy the database ID from URL

4. **Restart backend**:
   - Kill the dev server (Ctrl+C)
   - Run `npm run dev` again
   - Test health check again

## Step 5: Test Full Booking Flow (5 minutes)

**Goal**: Complete end-to-end test of form → backend → Notion

### 5a. Open Frontend

Visit: http://localhost:5173

You should see:
- Hero section with "Transform Your Fitness Journey"
- RebelsAI Academy branding
- 3 stat cards
- Booking form
- "Why Choose Us" section

### 5b. Fill Out Booking Form

Complete all fields:
- **Name**: Test User
- **Email**: test@example.com
- **Preferred Date**: Pick any future date
- **Message**: Test message - this is a great platform!

### 5c. Submit Form

Click "Book Training" button

**Expected**:
1. Button shows loading spinner
2. After 1-2 seconds, green success banner appears:
   "✅ Booking submitted successfully! We'll get back to you soon."
3. Form clears/resets
4. Success message disappears after 5 seconds

### 5d. Verify in Notion

1. Go to Notion workspace
2. Open "Training Bookings" database
3. Scroll to the end - you should see NEW entry with:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Preferred Date**: [your date]
   - **Message**: Test message - this is a great platform!
   - **Status**: Not started

**If it worked**: 🎉 The platform is fully functional!

### 5e: If Form Submission Failed

Red error banner shows: "❌ [error message]"

**Check**:
1. Backend logs in terminal - any errors?
2. Notion connection - run health check again
3. Form validation - did you fill all required fields?
4. Browser console (F12) - any JavaScript errors?

## Step 6: Test Admin API Endpoint (2 minutes)

**Goal**: Verify the protected admin endpoint works

### 6a. Generate Auth Token

Create base64 token from credentials:

```bash
echo -n "admin@rebelsai.nl:SecurePassword123" | base64
```

Output: `YWRtaW5AcmViZWxzYWkubmw6U2VjdXJlUGFzc3dvcmQxMjM=`

### 6b. Fetch All Bookings

```bash
curl -H "Authorization: Bearer YWRtaW5AcmViZWxzYWkubmw6U2VjdXJlUGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/admin/bookings
```

**Expected response**:
```json
{
  "count": 1,
  "bookings": [
    {
      "id": "abc123...",
      "name": "Test User",
      "email": "test@example.com",
      "date": "2025-12-20",
      "status": "Not started",
      "message": "Test message...",
      "createdAt": "2025-10-19T14:30:45.000Z"
    }
  ]
}
```

### 6c. Test Invalid Credentials

```bash
curl -H "Authorization: Bearer invalid_token" \
  http://localhost:5000/api/admin/bookings
```

**Expected response**:
```json
{
  "error": "Bad Request",
  "message": "Invalid token format"
}
```

## Step 7: Test Form Validation (2 minutes)

**Goal**: Verify client-side validation works

### 7a. Try Invalid Email

1. Go to http://localhost:5173
2. Fill form with:
   - Name: Test
   - Email: `not_an_email`
   - Date: [today]
3. Try to submit

**Expected**: Red error under email field: "Invalid email address"

### 7b. Try Empty Required Field

1. Leave Name field blank
2. Try to submit

**Expected**: Red error under Name field: "Name must be at least 2 characters"

### 7c. Try Message > 500 Characters

1. Paste >500 characters in Message field
2. Try to submit

**Expected**: Red error under Message field: "Message must be 500 characters or less"

## Step 8: Production Build Test (3 minutes)

**Goal**: Verify production build works locally

### 8a. Kill Dev Server

In terminal, press: `Ctrl+C`

### 8b. Build for Production

```bash
npm run build
```

**Expected output**:
```
> server build
> client build
Done building
```

Creates:
- `server/dist/` - compiled backend
- `client/dist/` - compiled frontend

### 8c. Start Production Build

```bash
npm run start
```

**Expected**:
- Server starts on http://localhost:5000
- Frontend served from server (same port)
- Visit http://localhost:5000 - should see the platform

### 8d. Test Production

- Fill out booking form at http://localhost:5000
- Submit
- Should create booking in Notion

Perfect! You've tested everything.

## Troubleshooting Reference

| Issue | Solution |
|-------|----------|
| `npm install` fails | Clear cache: `npm cache clean --force` then retry |
| Port 5000 in use | `lsof -ti:5000 \| xargs kill -9` or use different PORT |
| "❌ Connected" | Check NOTION_API_KEY and NOTION_DATABASE_ID in .env |
| Form won't submit | Check backend logs for errors |
| Frontend won't load | Kill server and restart with `npm run dev` |
| Build fails | Check for TypeScript errors: `npm run type-check` |

## Next Steps

### If Everything Works:
1. ✅ Celebrate! You have a working booking platform
2. Read `README.md` for full documentation
3. Read `RAILWAY_SETUP.md` for production deployment
4. Plan Phase 2 features

### If You Hit Issues:
1. Check troubleshooting section above
2. Check logs in terminal
3. Review `IMPLEMENTATION_SUMMARY.md` for architecture
4. Compare your setup with `QUICK_START.md`

## Quick Reference Commands

```bash
# Install dependencies
npm install

# Start development (both backend + frontend)
npm run dev

# Test Notion connection
curl http://localhost:5000/health

# Create booking via API
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","preferredDate":"2025-12-20"}'

# Get all bookings (with auth)
TOKEN=$(echo -n "admin@rebelsai.nl:SecurePassword123" | base64)
curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/bookings

# Build for production
npm run build

# Start production build
npm run start

# Type check
npm run type-check
```

## Success Criteria

You're good to go when:

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts both backend and frontend
- [ ] Health check shows "✅ Connected"
- [ ] Can fill out form without validation errors
- [ ] Form submission shows success message
- [ ] Booking appears in Notion database within 1-2 seconds
- [ ] Admin endpoint returns bookings with auth token
- [ ] Production build runs on http://localhost:5000
- [ ] All form validations work correctly

## Questions?

- Backend issues? Check `server/src/index.ts` and logs
- Frontend issues? Check `client/src/pages/home.tsx` and browser console
- API issues? Check `server/src/routes/bookings.ts`
- Notion issues? Check `.env` credentials and database columns

Ready? Start with: `npm install` 🚀
