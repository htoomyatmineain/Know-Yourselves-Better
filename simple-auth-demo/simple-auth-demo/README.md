# Simple Auth Demo

This project is a minimal, local demo showing:
- Frontend: `register.html`, `login.html`, `dashboard.html`
- Backend: `server.js` (Node + Express)
- Stores users in `data/users.json`, logs in `data/logs.txt` and per-user `data/<username>.txt`
- Uses `localStorage` on the client for session-like state.

## Run locally

1. Install Node.js (v14+).
2. In the project folder, install deps:
```bash
npm install
```
3. Start server:
```bash
npm start
```
Server will run at http://localhost:3000

4. Open `register.html` or `login.html` in your browser (serve via static server or open file directly).
   - If you run into CORS or file:// issues, serve the frontend with a simple static server:
```bash
npx http-server . -p 5500
# then open http://localhost:5500/register.html
```

## Notes
- This is a demo and **not production ready**. Passwords are hashed but files are stored in plaintext JSON/TXT.
- Remove `cors()` and adjust origin if hosting together.
