# Well Wisher 24/7 Pest Control Website & CRM System

## Project Overview
A complete professional, fully functional website and CRM system for managing pest control business operations.

## Technology Stack
- **Frontend:** React.js, Vite, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL

## Project Structure
```
wellwisher-247/
├── client/          # React frontend (Vite + TS)
├── server/          # Node.js/Express backend
├── docs/            # Project documentation
└── README.md        # This file
```

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)
- PowerShell

### 2. Database Setup
1. Create a PostgreSQL database named `wellwisher_crm`.
2. Execute the schema:
   ```powershell
   psql -U postgres -d wellwisher_crm -f C:\Users\admin\wellwisher-247\server\src\db\schema.sql
   ```

### 3. Backend Setup
1. Open PowerShell and navigate to `server/` folder:
   ```powershell
   cd C:\Users\admin\wellwisher-247\server
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Set environment variables in `.env` file.
4. Run the application:
   ```powershell
   npm start
   ```

### 4. Frontend Setup
1. Navigate to `client/` folder:
   ```bash
   cd client
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open browser to `http://localhost:3000`

### 5. Local Development (Combined)
```bash
# Terminal 1: Backend
cd server
npm install
cp .env.example .env
# Configure variables in .env
npm run dev

# Terminal 2: Frontend
cd client
npm install
npm run dev
```

### 6. Netlify Deployment
The project includes a `netlify.toml` configuration. To deploy:

**Option A: Netlify Dashboard**
1. Connect your GitHub repository: `parameshsrg2-DevOps/well-wisher-24-7`
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `client/dist`
3. Set environment variables (database, JWT, email)
4. Deploy

**Option B: Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## Frontend Pages (11 Total)
- Home - Main landing page with hero section
- About - Company information, mission, team
- Services - Pest control service catalog
- Service Detail - Individual service pages with details
- Pricing - BHK-based pricing plans
- Sectors - Industries served (Residential, Commercial, Hospitals, etc.)
- Blog - News and pest control tips
- Contact - Contact form with location information
- Login - User authentication
- Customer Dashboard - Booking overview and statistics
- Book Service - Service booking form

## User Roles
- Super Admin - Full system access, user management
- Admin - CRM management, reports
- Manager - Team supervision, bookings
- Office Staff - Lead handling, customer support
- Technician - Service execution, job completion
- Customer - Self-service booking, history

## Backend API Routes
- `GET /api/health` - Server health check
- `GET /api/services` - List pest control services
- `POST /api/bookings` - Create new booking
- `POST /api/contact` - Submit contact form
- `POST /api/login` - User authentication
- `POST /api/leads` - Capture new leads

## CRM Modules
- Dashboard - Business metrics overview
- Customer Management - Client database
- Lead Management - Enquiry tracking
- Booking System - Appointment scheduling
- Technician Management - Staff assignments
- Billing - Invoice generation
- AMC - Annual Maintenance Contracts
- Reminders - Automated notifications
- Reports - Business analytics

## Testing
- Thorough testing of navigation, forms, workflows, and database integration required.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)
Co-Authored-By: Claude Code <noreply@anthropic.com>

## Testing
- Thourough testing of navigation, forms, workflows, and database integration required.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)
Co-Authored-By: Claude Code <noreply@anthropic.com>