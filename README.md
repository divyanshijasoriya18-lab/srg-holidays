# SRG Holidays Pvt. Ltd. — Cab Booking Website

A working React + Node.js/Express cab booking starter project.

## Requirements
- Node.js 18+ and npm

## Run locally
1. Open a terminal in this project folder.
2. Install root and app dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Start frontend and backend:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

Frontend: http://localhost:5173  
Backend health check: http://localhost:5000/api/health

## What works
- Responsive single-page landing website
- Cab booking form with pickup, drop, date, time, cab type, passenger count and contact details
- Booking submissions saved by the backend to `server/data/bookings.json`
- Contact form submissions saved to `server/data/contacts.json`
- API validation and error handling
- Cities, services, blogs, reviews and FAQs sections

## API
- `GET /api/health`
- `POST /api/bookings`
- `GET /api/bookings` (demo/admin endpoint; protect before production)
- `POST /api/contact`

## Before going live
Configure HTTPS, a production database, authentication/admin access, email/SMS notifications, rate limiting, privacy policy, terms, and real business contact details. The sample phone/email/address and testimonials should be replaced with verified company information. The demo booking endpoint stores requests; it does not yet connect to a live driver dispatch or payment provider.
