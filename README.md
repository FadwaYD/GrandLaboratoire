# GRAND LABORATOIRE — site institutionnel
1. MySQL : `mysql -u root -p < backend/database.sql`
2. Backend : `cd backend && cp .env.example .env` (remplir DB_*, JWT_SECRET) puis `npm i && npm run seed-admin && npm run dev`
3. Frontend : `cd frontend && npm i && npm run dev` → http://localhost:5173 (admin : /admin)
