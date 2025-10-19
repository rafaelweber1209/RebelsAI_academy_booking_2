# RebelsAI Academy Platform - Documentation Index

Welcome! This document helps you navigate all the project documentation.

## 🚀 Getting Started (START HERE)

### For First-Time Setup
1. **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Step-by-step setup and testing guide
   - Pre-flight checklist
   - Installation instructions
   - Full testing procedures
   - Troubleshooting guide

### Quick Start (5 minutes)
2. **[QUICK_START.md](./QUICK_START.md)** - 3-step quick start
   - For experienced developers
   - Install → Configure → Run

## 📖 Documentation

### Understanding the Project
3. **[README.md](./README.md)** - Complete project documentation
   - Features overview
   - Tech stack explanation
   - Project structure
   - API reference
   - Environment variables
   - Troubleshooting

### Implementation Details
4. **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - What was built
   - Overview of all components
   - Technology choices
   - Code quality notes
   - Data flow explanation
   - Phase 2 features

## 🚢 Deployment

### Production Deployment
5. **[RAILWAY_SETUP.md](./RAILWAY_SETUP.md)** - Deploy to Railway
   - Step-by-step deployment
   - Environment variables
   - Custom domain setup
   - Monitoring and logs
   - Auto-deployment
   - Rollback procedures

## 📁 Project Structure Reference

```
/Rebels Academy platform/
├── Documentation Files (these .md files)
│   ├── INDEX.md                          ← You are here
│   ├── GETTING_STARTED.md               ← Start here for setup
│   ├── QUICK_START.md                   ← Quick 3-step guide
│   ├── README.md                        ← Full documentation
│   ├── IMPLEMENTATION_SUMMARY.md        ← What was built
│   └── RAILWAY_SETUP.md                 ← Production deployment
│
├── server/                              # Backend (Express.js)
│   ├── src/
│   │   ├── index.ts                     # Main server entry point
│   │   ├── middleware/
│   │   │   └── auth.ts                  # Authentication middleware
│   │   ├── routes/
│   │   │   └── bookings.ts              # API route handlers
│   │   └── services/
│   │       └── notion.ts                # Notion API integration
│   ├── package.json
│   └── tsconfig.json
│
├── client/                              # Frontend (React + Vite)
│   ├── src/
│   │   ├── main.tsx                     # React entry point
│   │   ├── index.css                    # Global styles
│   │   ├── pages/
│   │   │   └── home.tsx                 # Home page component
│   │   ├── components/
│   │   │   └── BookingForm.tsx          # Booking form component
│   │   └── services/
│   │       └── api.ts                   # API client
│   ├── index.html                       # HTML entry
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts                   # Vite configuration
│   ├── tailwind.config.ts               # Tailwind configuration
│   └── postcss.config.js                # PostCSS configuration
│
├── shared/
│   └── schema.ts                        # Zod validation schemas
│
├── package.json                         # Root monorepo config
├── tsconfig.json                        # Root TypeScript config
└── .gitignore                           # Git ignore rules
```

## 🎯 Quick Navigation by Task

### "I want to get it running locally"
→ Read: [GETTING_STARTED.md](./GETTING_STARTED.md)

### "I want to understand what was built"
→ Read: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)

### "I want complete API documentation"
→ Read: [README.md](./README.md) - API Reference section

### "I want to deploy to production"
→ Read: [RAILWAY_SETUP.md](./RAILWAY_SETUP.md)

### "I need to troubleshoot an issue"
→ Read: [GETTING_STARTED.md](./GETTING_STARTED.md) - Troubleshooting section
→ Or: [README.md](./README.md) - Support section

### "I want to understand the architecture"
→ Read: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - How It Works section

### "I want to modify the code"
→ Read: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Code Structure section

## 🛠️ Common Commands

```bash
# Setup
npm install                    # Install all dependencies
cp .env.example .env          # Create environment file

# Development
npm run dev                   # Start backend + frontend
npm run type-check           # Type check code

# Production
npm run build                # Build for production
npm run start                # Start production server

# Testing
curl http://localhost:5000/health  # Test Notion connection
```

## 📚 Key Files to Understand

### Backend
- **[server/src/index.ts](./server/src/index.ts)** - Express server setup, routing, middleware
- **[server/src/services/notion.ts](./server/src/services/notion.ts)** - Notion API integration
- **[server/src/routes/bookings.ts](./server/src/routes/bookings.ts)** - API endpoints

### Frontend
- **[client/src/pages/home.tsx](./client/src/pages/home.tsx)** - Home page layout
- **[client/src/components/BookingForm.tsx](./client/src/components/BookingForm.tsx)** - Booking form
- **[client/src/services/api.ts](./client/src/services/api.ts)** - API client

### Shared
- **[shared/schema.ts](./shared/schema.ts)** - Zod validation schemas (used by both frontend and backend)

## 🎓 Reading Order (For New Team Members)

1. **[INDEX.md](./INDEX.md)** (this file) - Get oriented
2. **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Understand architecture
3. **[README.md](./README.md)** - Learn features and API
4. **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Get it running
5. **[RAILWAY_SETUP.md](./RAILWAY_SETUP.md)** - Deploy to production

## 📞 Support & Troubleshooting

### For Setup Issues
- Check [GETTING_STARTED.md](./GETTING_STARTED.md) - Troubleshooting section
- Verify .env file has correct credentials
- Check backend logs in terminal

### For API Issues
- Read [README.md](./README.md) - API Endpoints section
- Use `curl` to test endpoints
- Check browser console for frontend errors

### For Notion Issues
- Verify database exists in Notion workspace
- Verify API key has database access
- Run health check: `curl http://localhost:5000/health`

### For Deployment Issues
- Read [RAILWAY_SETUP.md](./RAILWAY_SETUP.md) - Troubleshooting section
- Check Railway logs in dashboard
- Verify environment variables are set

## ✅ Verification Checklist

After setup, verify:
- [ ] `npm install` completes successfully
- [ ] `npm run dev` starts both servers
- [ ] http://localhost:5173 loads frontend
- [ ] http://localhost:5000/health shows "✅ Connected"
- [ ] Can fill and submit booking form
- [ ] Booking appears in Notion database
- [ ] http://localhost:5000/api/admin/bookings returns bookings

## 🎯 Success Criteria

You're all set when:
- ✅ Development environment runs with `npm run dev`
- ✅ All bookings sync to Notion in real-time
- ✅ Admin can fetch bookings via API
- ✅ Form validation works
- ✅ Production build runs locally
- ✅ Ready to deploy to Railway

## 📋 Next Steps

1. **Read** [GETTING_STARTED.md](./GETTING_STARTED.md)
2. **Run** `npm install`
3. **Execute** `npm run dev`
4. **Test** the full flow
5. **Deploy** using [RAILWAY_SETUP.md](./RAILWAY_SETUP.md)

---

**Questions?** Start with [GETTING_STARTED.md](./GETTING_STARTED.md) or check the relevant documentation file above.

**Ready?** Let's go! 🚀
