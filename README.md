# RebelsAI Academy - Booking Platform

Professional fitness coaching booking platform with direct Notion integration. Customers book training consultations through a React web app, and all data flows directly into Notion for trainer management.

## Features

- **Customer Booking Form**: Beautiful, responsive web interface for scheduling training consultations
- **Notion Integration**: All bookings automatically stored in Notion database
- **Admin Dashboard**: Protected API endpoint for trainers to access bookings
- **Form Validation**: Client-side and server-side validation with Zod
- **Dark Theme UI**: Modern, professional design with Tailwind CSS
- **TypeScript**: Fully typed frontend and backend
- **Ready for Production**: Pre-configured for Railway deployment

## Tech Stack

### Backend
- **Framework**: Express.js (Node.js)
- **Language**: TypeScript
- **Database**: Notion API
- **Validation**: Zod
- **Authentication**: Bearer Token (POC)

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form + Zod
- **Language**: TypeScript

### Infrastructure
- **Deployment**: Railway
- **Package Manager**: npm (workspaces)

## Project Structure

```
/
├── server/                           # Backend - Express API
│   ├── src/
│   │   ├── index.ts                 # Express server entry
│   │   ├── middleware/
│   │   │   └── auth.ts              # Bearer token auth
│   │   ├── routes/
│   │   │   └── bookings.ts          # API routes
│   │   └── services/
│   │       └── notion.ts            # Notion API integration
│   ├── package.json
│   └── tsconfig.json
├── client/                           # Frontend - React app
│   ├── src/
│   │   ├── main.tsx                 # React entry
│   │   ├── index.css                # Global styles
│   │   ├── pages/
│   │   │   └── home.tsx             # Landing page
│   │   ├── components/
│   │   │   └── BookingForm.tsx      # Booking form
│   │   └── services/
│   │       └── api.ts               # API client
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
├── shared/
│   └── schema.ts                     # Zod validation schemas
├── package.json                      # Root monorepo config
├── tsconfig.json                     # Root TS config
├── .gitignore
└── .env.example

```

## Quick Start

### 1. Clone and Install

```bash
npm install
```

### 2. Set Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update `.env` with your credentials:
```env
NOTION_API_KEY=your_api_key
NOTION_DATABASE_ID=your_database_id
ADMIN_EMAIL=admin@rebelsai.nl
ADMIN_PASSWORD=SecurePassword123
PORT=5000
NODE_ENV=development
```

### 3. Start Development

Run both backend and frontend:

```bash
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

### 4. Test the Flow

1. Open http://localhost:5173 in your browser
2. Fill out the booking form
3. Click "Book Training"
4. Check your Notion database - the booking should appear!

## API Endpoints

### POST /api/bookings
Submit a new booking from the form

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "preferredDate": "2025-12-20",
  "message": "I want strength training"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Booking submitted successfully!",
  "id": "notion-page-id"
}
```

### GET /api/admin/bookings
Fetch all bookings (requires auth token)

**Headers**:
```
Authorization: Bearer <base64(email:password)>
```

**Example**:
```bash
TOKEN=$(echo -n "admin@rebelsai.nl:SecurePassword123" | base64)
curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/bookings
```

### GET /health
Health check with Notion connection status

## Notion Setup

Your Notion database needs the following columns:

| Column | Type | Required |
|--------|------|----------|
| Name | Title | Yes |
| Email | Email | Yes |
| Preferred Date | Date | Yes |
| Message | Rich Text | No |
| Status | Select | Yes (default: "Not started") |
| Assigned Trainer | Select | No |
| Assigned Intake | Select | No |
| Notes | Rich Text | No |

## Building for Production

```bash
npm run build
```

This creates:
- `server/dist/` - Compiled backend
- `client/dist/` - Compiled frontend

Test production build locally:

```bash
npm run start
```

## Environment Variables

See `.env.example` for all required variables:

- `NOTION_API_KEY` - Your Notion API token
- `NOTION_DATABASE_ID` - Your "Training Bookings" database ID
- `ADMIN_EMAIL` - Admin email for API auth
- `ADMIN_PASSWORD` - Admin password for API auth
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `VITE_API_URL` - Frontend API URL

## Deployment to Railway

See `RAILWAY_SETUP.md` for detailed deployment instructions.

### Quick Deploy

1. Push to GitHub
2. Connect GitHub repo to Railway
3. Set environment variables in Railway dashboard
4. Auto-deploy on push to main branch

## Phase 2 Features (Future)

- Email notifications (customer + admin)
- Trainer availability calendar
- Payment processing
- Proper JWT authentication
- User account system
- Dashboard analytics

## Support

For issues or questions, check:
1. Environment variables are correctly set
2. Notion API key has database access
3. Database ID is correct
4. Backend health check passes: http://localhost:5000/health

## License

Private - RebelsAI Academy
