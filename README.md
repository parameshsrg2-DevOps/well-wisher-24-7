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

### 4. Frontend Setup (Coming Soon)
- Navigate to `client/` and run `npm install`.

## User Roles
- Super Admin, Admin, Manager, Office Staff, Technician, Customer

## CRM Modules
- Dashboard, Customer Management, Lead Management, Booking System, Technician Management, Billing, AMC, Reminders, Reports

## Testing
- Thourough testing of navigation, forms, workflows, and database integration required.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)
Co-Authored-By: Claude Code <noreply@anthropic.com>