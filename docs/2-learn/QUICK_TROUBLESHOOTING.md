# 🔧 Quick Troubleshooting Reference

**Last Updated:** October 19, 2025 (Based on real debugging session)

## Common Issues & Solutions

### ❌ "Could not find database with ID: xxxxxxx"
**Problem:** Wrong database ID used
**Solution:**
1. Open your database directly (don't use Share link)
2. Copy the URL from browser address bar
3. Extract the ID between `so/` and `?v=`
4. Update `.env` with the correct ID
**Prevention:** Always use direct database URL, never Share link

---

### ❌ "Property not found" or silent failure
**Problem:** Column name has typo
**Common typos:**
- `Emajl` instead of `Email`
- `Preffered Date` instead of `Preferred Date`
- `Messages` instead of `Message`

**Solution:**
1. Go to Notion and check column names
2. Make sure they spell exactly: Email, Preferred Date, Message
3. Update code if needed
**Prevention:** Copy-paste column names from reference, don't type them

---

### ❌ "Status is expected to be status."
**Problem:** Used wrong Status field type
**Solution:**
1. Change from `select: { name: 'Not started' }` to `status: { name: 'Not started' }`
2. In Notion, make sure Status column is type "Status", not "Select"
**Prevention:** Remember: `status` type ≠ `select` type

---

### ❌ Can't find integration in Share menu
**Problem:** Looking in wrong place
**Solution:**
1. Go to three dots menu (•••) on your database
2. Click "Add connections"
3. Search for "RebelsAI Booking"
**Prevention:** Share = people. Add connections = integrations.

---

### ❌ "API token is invalid"
**Problem:** Wrong or expired API key
**Solution:**
1. Go to https://www.notion.com/my-integrations
2. Regenerate the integration token
3. Update `.env` with new token
**Prevention:** Copy full token (should start with `ntn_`)

---

## ✅ How to Verify Everything Works

### Step 1: Test API Token
```bash
curl -X GET "https://api.notion.com/v1/users/me" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
Should return user info, not an error.

### Step 2: Verify Database Access
```bash
curl -X POST "https://api.notion.com/v1/search" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Notion-Version: 2022-06-28" \
  -d '{"filter":{"value":"database","property":"object"}}'
```
Should show your database with correct ID and column names.

### Step 3: Test Booking Creation
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","preferredDate":"2025-12-25","message":"test"}'
```
Should return success with booking ID.

### Step 4: Check Notion Database
- Open your Notion database
- Should see new entry appear within 1-2 seconds
- All fields should match what you submitted

---

## 🎯 Debugging Checklist

Before saying "it's broken", check:

- [ ] `.env` file exists and has all variables
- [ ] `.env` variables match what's in Notion integration settings
- [ ] Database ID is from direct URL, not Share link
- [ ] All column names spelled exactly right (Email not Emajl, Preferred Date not Preffered)
- [ ] Status column is "Status" type, not "Select"
- [ ] Integration connected via "Add connections", not Share menu
- [ ] Backend is running (`npm run dev` or `npm run start`)
- [ ] No network errors (check browser console F12)
- [ ] Tried querying API directly (curl command above)

---

## 📞 Getting Help

1. **Check error message** - It usually tells you exactly what's wrong
2. **Look it up above** - Most issues are covered here
3. **Read DEBUGGING_LESSONS.md** - Full details on each mistake and how to fix
4. **Read NOTION_SETUP_GUIDE.md** - Step-by-step setup reference

---

## 💡 Pro Tips

1. **Test incrementally**
   - Test backend alone (not frontend)
   - Query API directly (not through form)
   - This isolates where the problem is

2. **Use API as source of truth**
   - Query the API to see what's really there
   - Don't assume the UI is correct

3. **Copy-paste vs type**
   - Copy-paste column names to avoid typos
   - One letter wrong and everything breaks

4. **Error messages are helpful**
   - "Could not find database" → Wrong ID
   - "Status is expected to be status" → Wrong field type
   - "Property not found" → Typo in column name

---

**Remember:** Most issues come from:
1. Wrong database ID (use direct URL!)
2. Column name typos (copy-paste!)
3. Wrong field types (status ≠ select!)
4. Wrong menu (Add connections not Share!)

