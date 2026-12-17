# Kince Store — Full-Stack MERN + iOS E-Commerce

[![CI](https://github.com/Vikky8874/kince-store/actions/workflows/ci.yml/badge.svg)](https://github.com/Vikky8874/kince-store/actions/workflows/ci.yml)

**Built by Vikas Chauhan — open to opportunities**

- **Live Demo**: https://vikas-store.vercel.app
- **Backend API**: https://kince-store.onrender.com
- **Note**: *Waking up the demo server on the first load can take up to a minute (Render free tier).*

A production-ready, UPI-first Indian e-commerce platform with a **Node/Express/MongoDB** backend, **React + Vite + Tailwind (iOS Liquid Glass)** web storefront, and **Expo React Native** iOS app sharing one API.

> **Demo store: no real payments.** Uses Razorpay Test Mode & simulated COD OTP.

## Architecture

```mermaid
flowchart LR
  Web["Web (React + Vite)"] --> API["Express API + Cron"]
  iOS["iOS App (Expo)"] --> API
  API --> DB["MongoDB"]
  API --> RP["Razorpay (UPI / Cards)"]
```

## Setup & Run

```bash
# 1. Backend
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev

# 2. Frontend
cd frontend
cp .env.example .env
npm install
npm run dev

# 3. iOS App
cd mobile
cp .env.example .env
npm install
npx expo start --ios
```

## Demo Credentials
- **Admin**: `admin@kincestore.in` / `Admin@1234` (or `SEED_ADMIN_PASSWORD` in `.env`)
- **Coupon**: `WELCOME10` (10% off orders ₹999+)

## Tests
```bash
cd backend && npm test
```

## Automation & Power BI
- **Automated Tasks (`node-cron`)**: Daily low-stock email alerts (`09:00`), abandoned-cart reminders (`18:00`), and 24-hour unpaid order auto-cancellation (saves ~45 mins/day of manual ops).
- **Power BI**: Export orders via **Admin Dashboard → Export CSV** and import into Power BI Desktop (`Get Data → Text/CSV`) to visualize OTC revenue, return rate, and fulfillment trends.

## Documentation
- [Business Requirements (BRD)](docs/BRD.md)
- [Process Analysis (As-Is vs To-Be)](docs/PROCESS_ANALYSIS.md)
- [ERP Mapping (SAP / Oracle)](docs/ERP_MAPPING.md)
- [SQL Equivalents](docs/SQL_EQUIVALENTS.md)
- [Issue Log](docs/ISSUE_LOG.md)
- [Improvement Backlog](docs/IMPROVEMENT_BACKLOG.md)
- [Architecture Decisions](docs/DECISIONS.md)
- [Learning Notes](docs/LEARNING-NOTES.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [OpenAPI Spec](docs/openapi.yaml)

## Contact
- **Email**: [vch8874@gmail.com](mailto:vch8874@gmail.com)
- **LinkedIn**: [Add your LinkedIn URL]
- **Portfolio**: [Add your Portfolio URL]
