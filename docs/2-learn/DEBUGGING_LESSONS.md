# 🔍 Notion Integration - Debugging Lessons Learned

**Date:** October 19, 2025
**Topic:** Complete debugging journey and lessons from setting up Rebels Academy Notion integration

---

## 🎯 Summary

This document captures the **exact mistakes** we made, **how we discovered them**, and **how to avoid them next time**. This is real-world debugging experience, not theoretical knowledge.

---

## 🔴 Mistake #1: Wrong Database ID from Share Link

### The Problem
We used the ID from the Share link:
```
https://www.notion.so/291000d0c41280c7a2e7ffe275aa0bbf?v=xxxx
                      ↑ This ID didn't work!
```

When we tried to use this in the API, Notion returned:
```
"Could not find database with ID: 291000d0-c41280c7-a2e7-ffe275aa0bbf"
```

### Why It Happened
- We followed the "official" guides that say "copy from Share link"
- But Notion shows **different IDs in different places** depending on context
- The Share link shows the **page/parent ID**, not the actual database ID

### How We Fixed It
1. Used the Notion API to query what the integration could actually access
2. The API returned the REAL database ID: `291000d0c4128020a43ceffa69a8874d`
3. Updated `.env` with the correct ID
4. Everything worked!

### The Lesson
**Don't trust URLs from Share links!** Instead:
- Open the database directly (click on it)
- Copy the URL from the browser address bar
- Extract the ID between `so/` and `?v=`
- This is the ACTUAL database ID

### How to Identify This Mistake
```
Error message: "Could not find database with ID: xxxxxxx"
Solution: Get the ID from direct database URL, not Share link
```

---

## 🔴 Mistake #2: Column Name Typos

### The Problem
We created columns with typos:
- ❌ `Emajl` (instead of `Email`)
- ❌ `Preffered Date` (instead of `Preferred Date`)

When the API tried to create bookings, it failed silently (or with cryptic errors).

### Why It Happened
- Hand-typing column names instead of copy-pasting
- The typos seemed "close enough"
- But the API is strict: field names MUST match exactly

### How We Fixed It
1. Looked at what columns the API search returned
2. Saw: `"Emajl": { "type": "email" }` and `"Preffered Date": { "type": "date" }`
3. Renamed them to `Email` and `Preferred Date` in Notion
4. Everything worked!

### The Lesson
**Spelling is CRITICAL in database fields.**

Always:
- Copy-paste column names from a reference
- Double-check spelling (especially "Preferred" not "Preffered")
- Match the exact capitalization
- Test immediately after creating columns

### How to Identify This Mistake
```
Error: Form submission fails silently, or with vague error
Solution: Check column names in Notion match exactly what code expects
```

---

## 🔴 Mistake #3: Status Field Type

### The Problem
We tried to create Status as a `select` type:
```javascript
Status: {
  select: {      // ❌ WRONG
    name: 'Not started',
  },
},
```

Notion API returned:
```
"Status is expected to be status."
```

### Why It Happened
- We assumed "Select" was the right type for a status field
- Both select and status are "dropdown" fields, so they seemed equivalent
- But Notion treats them differently at the API level

### How We Fixed It
1. Changed the field type from `select` to `status` in the code
2. Created the Status column as "Status" type in Notion
3. The API now accepts the data correctly!

### The Lesson
**Notion has multiple dropdown types, and they're NOT interchangeable:**
- `select` = Simple dropdown for categories
- `status` = Workflow status (with groups like "To-do", "In progress")

Know the difference and use the right one!

### How to Identify This Mistake
```
Error: "Status is expected to be status"
Solution: Change field type from "select" to "status" in code
```

---

## 🔴 Mistake #4: Confused Share vs Add Connections

### The Problem
We tried to find "RebelsAI Booking" in the Share menu, but it wasn't there.

```
Share menu search: "RebelsAI Booking" → No results
```

We thought the integration wasn't set up correctly!

### Why It Happened
- The "official" guides mixed up terminology
- Share menu shows PEOPLE (emails)
- Add connections shows INTEGRATIONS (bots)
- We didn't realize these were two different systems

### How We Fixed It
1. Realized Share menu is for sharing with people
2. Used three dots menu → "Add connections" instead
3. Found "RebelsAI Booking" and connected it
4. Everything worked!

### The Lesson
**Notion has TWO different access systems:**

| System | What For | Where | Shows |
|--------|----------|-------|-------|
| Share | People | Share button | Emails, people |
| Add Connections | Integrations | Three dots menu | Integration names |

They serve completely different purposes!

### How to Identify This Mistake
```
You think: "Why isn't my integration showing up?"
You're looking in: Share menu
Solution: Go to three dots → Add connections instead
```

---

## 🧪 The Debugging Process We Used

### Step 1: Isolated Testing
**What we did:** Started backend alone (no frontend)
**Why:** Eliminated variables and focused on the API connection

```bash
PORT=3333 npm run dev
```

### Step 2: Direct API Queries
**What we did:** Used curl to test the Notion API directly
**Why:** Saw exactly what the API was returning, not filtered through our code

```bash
curl -X POST "https://api.notion.com/v1/search" \
  -H "Authorization: Bearer $TOKEN" ...
```

### Step 3: Examined API Responses
**What we did:** Looked at the actual database structure returned
**Why:** This showed us the REAL column names and field types

### Step 4: Fixed One Thing at a Time
**What we did:** Fixed database ID first, then column names, then Status type
**Why:** Each fix was incremental, so we could identify which was the actual problem

### Lesson
**Debugging Strategy:**
1. Test in isolation (backend alone)
2. Query the API directly
3. Read error messages carefully
4. Fix one issue at a time
5. Verify each fix works

---

## ✅ The Correct Way (After Learning)

### Getting Database ID
```
1. Open database directly
2. Copy URL from browser address bar
3. Extract ID between "so/" and "?v="
4. Done!
```

### Creating Columns
```
1. Use exact column names: Email (not Emajl), Preferred Date (not Preffered Date)
2. Use Status type (not select) for Status field
3. Copy-paste from reference to avoid typos
4. Test immediately
```

### Connecting Integration
```
1. Three dots menu
2. Add connections
3. Select "RebelsAI Booking"
4. Done!
```

### Testing
```
1. Query Notion API directly
2. Verify ID is correct
3. Then test booking creation
4. Then test web form
```

---

## 🎓 Key Principles

### 1. **Always Verify Credentials Work**
Don't assume your API key works. Test it immediately:
```bash
curl -X GET "https://api.notion.com/v1/users/me" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 2. **Use the API as Your Source of Truth**
Don't trust the Notion UI for database IDs and field names. Query the API:
```bash
curl -X POST "https://api.notion.com/v1/search" ...
```

### 3. **Test Each Layer in Isolation**
- Test backend alone (before frontend)
- Test API alone (before web form)
- Test one field at a time

### 4. **Read Error Messages Carefully**
The error message usually tells you EXACTLY what's wrong:
- "Status is expected to be status" → Change field type
- "Could not find database" → Wrong ID or not connected
- "Property not found" → Typo in column name

### 5. **Match Everything Exactly**
- Database ID must match
- Column names must be spelled exactly
- Field types must match what the API expects

---

## 🚀 For Future Integrations

When setting up a new Notion integration:

1. **Create API integration first**
   - Get the secret token
   - Test it works immediately

2. **Create Notion database**
   - Verify database structure matches what you need
   - Get the database ID from direct URL (not Share link)

3. **Connect integration to database**
   - Use three dots → Add connections
   - Not the Share menu!

4. **Query the API**
   - Use the search endpoint to see what you can access
   - Verify all column names and types
   - This is your source of truth

5. **Test incrementally**
   - Backend alone
   - API alone
   - Then frontend

6. **Debug using API queries**
   - Don't rely on web UI for verification
   - Query the API directly to see what's actually there

---

## 📝 Common Errors & Solutions

| Error Message | Problem | Solution |
|---------------|---------|----------|
| "Could not find database" | Wrong database ID | Use direct URL ID, not Share link |
| "Property not found" | Column name typo | Check spelling exactly |
| "Status is expected to be status" | Wrong field type | Use status type, not select |
| "Could not find integration" | Not connected properly | Use Add connections, not Share |
| "API token is invalid" | Wrong token | Regenerate from my-integrations |

---

## 🎉 Summary

We learned the hard way so you don't have to:
1. **Database IDs differ** between different URL contexts - use direct database URL
2. **Spelling matters** - typos break everything
3. **Field types matter** - Status ≠ Select
4. **Share ≠ Add Connections** - two different systems
5. **Test incrementally** - isolate each layer
6. **Use the API as truth** - don't trust the UI

**Remember:** When something doesn't work, the error message usually tells you exactly what's wrong. Read it carefully!

---

**Created:** October 19, 2025
**Based on:** Real debugging session
**For:** Future reference when setting up Notion integrations
