# WorkerHub (MERN)

A starter marketplace for local workers (plumber, teacher, electrician, maid, paperboy, etc.) built with the MERN stack.

## Features

- Browse categories and workers
- Worker profiles with price, address, details
- JWT authentication (customer, worker, admin)
- Admin panel (manage categories, basic worker moderation)
- Tailwind UI on React (Vite)
- Ready for deployment to Render (API) + Vercel/Netlify (web)

## Local Setup (Quick)

1) Create a MongoDB Atlas database and copy the connection string.

2) In VS Code:
```bash
# Terminal 1
cd backend
cp .env.example .env    # then edit values
npm install
npm run dev

# Terminal 2
cd ../frontend
cp .env.example .env    # then edit values
npm install
npm run dev
```
- API base URL should match your backend (default is http://localhost:5000).
- Seed sample data (optional): `cd backend && npm run seed`

## Deploy (High-level)

- **Backend** (Render/Railway/Heroku):
  - Set env vars: `MONGO_URI`, `JWT_SECRET`, `CORS_ORIGIN`
  - Start command: `node src/server.js`
- **Frontend** (Vercel/Netlify):
  - Build command: `npm run build`
  - Set `VITE_API_BASE_URL` to your deployed backend URL.

See each subfolder for more.
