# 🚀 Notion Integration Setup Guide - For Vibe Coders

**Goal:** Connect your booking app to Notion so bookings are automatically saved.

**Last Updated:** October 19, 2025 (After Real-World Debugging)

---

## 📋 QUICK CHECKLIST

- [ ] Step 1: Created Notion Integration (got API key with secret)
- [ ] Step 2: Created "Training Bookings" database
- [ ] Step 3: Added all required columns with CORRECT spelling
- [ ] Step 4: Connected database via three dots → Add connections
- [ ] Step 5: Got database ID from direct database URL
- [ ] Step 6: Created .env file in project
- [ ] Step 7: Tested connection with API script
- [ ] Step 8: App is working!

---

## 🔑 STEP 1: Create Notion Integration (Get API Key with Secret)

### What: You're creating a "connection token" so your app can access Notion
### Why: Without this, your app can't talk to Notion

### Instructions:

1. Go to: **https://www.notion.com/my-integrations**
   - You need to be logged into your Notion workspace

2. Click **"+ New Integration"** (top right)

3. Fill in:
   - **Name**: `RebelsAI Booking` (or any name you want)
   - **Associated workspace**: Select your workspace
   - **Logo**: (optional, skip it)

4. Click **"Create Integration"**

5. You'll see a page with:
   - "Internal Integration Token" section
   - A long string that starts with `ntn_`
   - **This is your SECRET**

6. **COPY THIS** - it's your API Key:
   ```
   ntn_XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

7. **SAVE IT SOMEWHERE SAFE** (we'll use it next)

✅ **Done with Step 1!**

---

## 📚 STEP 2: Create Your Notion Database

### What: The database where all bookings will be stored
### Why: This is where the data lives

### Instructions:

1. Go to your Notion workspace (https://www.notion.so)

2. Create a new page:
   - Click **"+ Add a page"** (or similar)
   - Give it a name: `Training Bookings`

3. Convert to a database:
   - Click **"+ Add a database"**
   - Choose **"Table"** (like Excel)
   - Name it: `Training Bookings`

✅ **Database created! Now let's add columns...**

---

## 🗂️ STEP 3: Add Database Columns (CAREFUL WITH SPELLING!)

### What: The "fields" that store booking information
### Why: So we can save Name, Email, Date, etc.

### ⚠️ CRITICAL: Column names MUST be spelled EXACTLY as shown!

### Instructions:

You should see a table with one column: **"Name"**

**Add these columns** (click the **+** to add new ones):

| # | Column Name | Type | How to Add | Important |
|---|-------------|------|-----------|-----------|
| 1 | Name | Title | (already exists) | Must be exactly "Name" |
| 2 | Email | Email | Click + → Email | NOT "Emajl" or "Email address" |
| 3 | Preferred Date | Date | Click + → Date | NOT "Preffered" - P-R-E-F-E-R-R-E-D |
| 4 | Message | Rich Text | Click + → Text | NOT "Messages" |
| 5 | Status | Status | Click + → Status | **IMPORTANT: Status type, not Select!** |
| 6 | Assigned Trainer | Select | Click + → Select | (leave options empty) |
| 7 | Assigned Intake | Select | Click + → Select | (leave options empty) |
| 8 | Notes | Rich Text | Click + → Text | For internal notes |

### 🚨 COMMON MISTAKES TO AVOID:

❌ Typing "Emajl" instead of "Email"
❌ Typing "Preffered Date" instead of "Preferred Date"  
❌ Using "Select" type for Status (it's a "Status" type!)
❌ Using "Message" plural instead of "Message"

**Lesson Learned:** We spent hours debugging because of typos. Copy-paste the column names from above to avoid this!

**For the Status column specifically:**
- Click the + to create it
- Choose type: **Status** (NOT Select!)
- Add these options:
  - "Not started"
  - "Scheduled"
  - "Completed"
  - "Cancelled"

✅ **Database structure is ready!**

---

## 🔗 STEP 4: Connect Database with Integration

### What: Giving your integration permission to access the database
### Why: The integration needs explicit permission in Notion's system

### Instructions:

1. Open your **"Training Bookings"** database in Notion

2. Click the **three dots (•••)** menu (top right)

3. Look for **"Add connections"** option

4. Click **"Add connections"**

5. Search for: **"RebelsAI Booking"** (the integration you created in Step 1)

6. Click on it when it appears

7. Confirm/complete the connection

8. You should see it listed under **"Active connections"**

✅ **Your integration now has database access!**

---

## 🆔 STEP 5: Get Your Database ID (THE RIGHT WAY)

### What: A unique identifier for your database
### Why: So the app knows which database to save to

### ⚠️ CRITICAL: There are WRONG and RIGHT ways to get this!

### Instructions:

**WRONG WAY (Don't do this):**
- ❌ Copy from Share link
- ❌ Copy from browser history
- ❌ Use the URL shown when sharing

**RIGHT WAY (Do this):**

1. **Open your "Training Bookings" database directly** (click on it in your workspace)

2. Look at the **URL in your browser address bar**
   - It should look like:
   ```
   https://www.notion.so/RebelsAI-Booking-291000d0c4128020a43ceffa69a8874d?v=291000d0c412800da3f4000c30e2a967
   ```

3. **Extract the ID between `so/` and `?v=`**
   ```
   https://www.notion.so/[THIS IS YOUR DATABASE ID]?v=xxxxx
                         ↑
                         Extract this part
   ```

4. Remove the "-RebelsAI-Booking-" part if present, keep just:
   ```
   291000d0c4128020a43ceffa69a8874d
   ```

5. **COPY IT** - this is your Database ID

### ⚠️ LESSON LEARNED:

We got DIFFERENT IDs from different URLs:
- Share link: `291000d0c41280c7a2e7ffe275aa0bbf` ❌ WRONG
- Direct database URL: `291000d0c4128020a43ceffa69a8874d` ✅ CORRECT

**Why?** Nested databases show different IDs in different contexts. Always use the direct database URL!

✅ **You now have:**
- API Key (Secret): `ntn_XXXX...`
- Database ID: `291000d0c4128020a43ceffa69a8874d`

---

## 📄 STEP 6: Create .env File in Your Project

### What: A file that stores your secret credentials
### Why: So the app knows how to access Notion

### Instructions:

1. Open your project folder:
   ```
   /Users/rafaelweber/Downloads/Rebels Academy platform
   ```

2. Create a new file called: `.env`

3. Paste this content (update with YOUR values):
   ```env
   NOTION_API_KEY=ntn_YOUR_SECRET_HERE
   NOTION_DATABASE_ID=YOUR_DATABASE_ID_HERE
   ADMIN_EMAIL=admin@rebelsai.nl
   ADMIN_PASSWORD=SecurePassword123
   PORT=5000
   NODE_ENV=development
   VITE_API_URL=http://localhost:5000
   ```

4. Replace:
   - `ntn_YOUR_SECRET_HERE` with your API key from Step 1
   - `YOUR_DATABASE_ID_HERE` with your database ID from Step 5

5. **Save the file**

⚠️ **IMPORTANT:** Do NOT share this file! It has your secrets!

✅ **File created and configured!**

---

## 🧪 STEP 7: Test the Connection

### What: Making sure everything is connected
### Why: To catch problems early

### Instructions:

1. **Create this file** in your project: `test-notion.sh`

```bash
#!/bin/bash

TOKEN="ntn_YOUR_API_KEY"
DB_ID="YOUR_DATABASE_ID"

echo "Testing Notion API connection..."
curl -s -X POST "https://api.notion.com/v1/search" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -H "Notion-Version: 2022-06-28" \
  -d '{
    "filter": {
      "value": "database",
      "property": "object"
    }
  }' | jq .
```

2. Replace `ntn_YOUR_API_KEY` and `YOUR_DATABASE_ID` with your actual values

3. Run it:
```bash
bash test-notion.sh
```

4. You should see your database listed with the CORRECT ID:
   ```json
   {
     "object": "database",
     "id": "291000d0-c412-8020-a43c-effa69a8874d",
     "title": "Training Bookings"
   }
   ```

### If it says "Could not find database":

**Check these things:**

1. **Is the API key correct?**
   - Go back to https://www.notion.com/my-integrations
   - Check that you copied the full token (should be long!)

2. **Is the database ID correct?**
   - Open your database directly (click on it)
   - Extract from the URL (between `so/` and `?v=`)
   - Double-check for typos

3. **Is the database connected?**
   - Three dots menu → Connections
   - Is "RebelsAI Booking" listed?
   - If not, add it via "Add connections"

4. **Wait and retry**
   - Notion sometimes takes 30 seconds to sync

✅ **Connection is working!**

---

## 🚀 STEP 8: Now You Can Test the Full App

### Instructions:

1. Start the app:
   ```bash
   npm run dev
   ```

2. Open in browser:
   ```
   http://localhost:5173
   ```

3. Fill out the booking form and submit

4. Go to your Notion database and see the booking appear!

✅ **You're done! It should all work now!**

---

## 🐛 Troubleshooting

### Problem: "API token is invalid"
**Solution:**
- Verify token format (starts with `ntn_`)
- Check you didn't add extra spaces
- Regenerate token at https://www.notion.com/my-integrations

### Problem: "Could not find database with ID"
**Solution:**
- Verify database ID from direct database URL (not Share link)
- Check database is connected via "Add connections"
- Make sure column names are spelled EXACTLY right
- Wait 30 seconds for Notion to sync

### Problem: Booking doesn't appear in Notion
**Solution:**
- Check backend logs (where `npm run dev` is running)
- Verify all column names are spelled correctly (Email not Emajl!)
- Check Status is a "Status" type, not "Select"
- Look at browser console (F12 → Console tab) for errors

### Problem: Still stuck?
**Next steps:**
- Run the test script to verify credentials work
- Use the API directly to test (don't use the web form yet)
- Check exact column names in your Notion database

---

## 📝 KEY LESSONS LEARNED (October 19, 2025)

### Mistake #1: Wrong Database ID from Share Link
- ❌ Copying ID from Share link → Wrong ID
- ✅ Copying ID from direct database URL → Correct ID
- **Lesson:** Always use the direct database URL, not Share link

### Mistake #2: Column Name Typos
- ❌ "Emajl" instead of "Email"
- ❌ "Preffered Date" instead of "Preferred Date"
- **Lesson:** Spelling matters! Copy-paste column names

### Mistake #3: Status Field Type
- ❌ Using "Select" type for Status
- ✅ Using "Status" type for Status
- **Lesson:** Know the difference between Notion field types

### Mistake #4: Confusion Between Share and Add Connections
- ❌ Looking for integration in Share menu
- ✅ Using "Add connections" from three dots menu
- **Lesson:** Share = for people, Add connections = for integrations

---

## ✅ SUCCESS SIGNALS

You'll know it's working when:

1. ✅ `npm run dev` starts without errors
2. ✅ http://localhost:5173 shows the booking form
3. ✅ You can fill out and submit the form
4. ✅ Success message appears on screen
5. ✅ New entry appears in your Notion database within 1-2 seconds
6. ✅ The entry has all your data (Name, Email, Date, Message)
7. ✅ Status field shows "Not started"

---

**You've got this! And you now know the RIGHT way to set it up!** 🎉
