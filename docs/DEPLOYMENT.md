# Deployment Guide

1. **Database (MongoDB Atlas)**: Create a free M0 cluster, whitelist `0.0.0.0/0` (or Render IPs), and copy `MONGODB_URI`.
2. **Backend (Render / Railway)**: Deploy `backend/` using `backend/Dockerfile` or `npm start`. Set all variables from `backend/.env.example`.
3. **Web (Vercel / Netlify)**: Set root directory to `frontend`, build command `npm run build`, output `dist`, and set `VITE_API_URL` to your deployed backend URL.
4. **iOS (EAS + TestFlight)**:
   - `cd mobile && npm install`
   - `npx eas build --platform ios --profile production`
   - `npx eas submit --platform ios`
   - **App Store Checklist**: Privacy policy URL, in-app account deletion (`DELETE /api/profile`), Sign in with Apple enabled, screenshots for 6.7" and 6.1" iPhones.
