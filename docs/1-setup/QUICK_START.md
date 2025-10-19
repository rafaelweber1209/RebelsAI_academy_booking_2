# Quick Start Guide

Get RebelsAI Academy booking platform running in 3 steps!

## Prerequisites

- Node.js 18+ installed
- npm 9+
- A Notion account with API credentials

## Step 1: Install Dependencies

```bash
npm install
```

This installs all dependencies for both backend and frontend using npm workspaces.

## Step 2: Configure Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env
```

Update `.env` with your Notion credentials:

```env
NOTION_API_KEY=ntn_QTc13681682944dWVwsirbNm6AHvXeg5uaPYGnK9XpjfMg
NOTION_DATABASE_ID=290000d0-c412-8062-ad5e-fe386334f025
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=SecurePassword123
PORT=5000
NODE_ENV=development
```

## Step 3: Start Development Mode

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 5173) simultaneously.

## Verify It's Working

### Frontend
Open your browser to: http://localhost:5173

You should see the RebelsAI Academy booking platform with:
- Hero section with stats
- Booking form
- "Why Choose Us" section
- Footer

### Backend Health Check
Visit: http://localhost:5000/health

You should see:
```json
{
  "status": "ok",
  "timestamp": "2025-10-19T...",
  "notion": "✅ Connected"
}
```

If Notion shows an error, verify your API key and database ID.

## Test the Full Flow

1. Fill out the booking form on the frontend
2. Click "Book Training"
3. You should see a success message
4. Open your Notion workspace and check the "Training Bookings" database
5. Your booking should appear as a new page!

## Troubleshooting

### "❌ Connected" on health check
- Verify `NOTION_API_KEY` in `.env`
- Verify `NOTION_DATABASE_ID` in `.env`
- Check that the API key has access to the database

### Form submission fails
- Check backend logs in the terminal
- Verify all environment variables are set
- Check that the backend is running on port 5000

### Port already in use
- Backend tries port 5000, frontend tries 5173
- You can change `PORT` in `.env` for the backend
- Edit `client/vite.config.ts` to change frontend port

## Next Steps

- Read `README.md` for full documentation
- See `RAILWAY_SETUP.md` for production deployment
- Check the specification for all features

## API Testing

Test the API directly using curl:

```bash
# Create a booking
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "preferredDate": "2025-12-20",
    "message": "Test booking"
  }'

# Fetch all bookings (requires auth)
TOKEN=$(echo -n "admin@rebelsai.nl:SecurePassword123" | base64)
curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/bookings
```

## Need Help?

Check the troubleshooting section in `README.md` or review the technical specification for implementation details.
