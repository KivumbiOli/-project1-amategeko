# My Project

Short description of what this project does and who it's for.

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express (server.js)
- Package manager: npm or yarn

## Local Setup
1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

2. **Environment variables**
   Create a `.env` file in the project root (do **not** commit this file). Example:
   ```bash
   PORT=3000
   MOMO_API_KEY=your_key_here
   MOMO_API_SECRET=your_secret_here
   MOMO_SUBSCRIPTION_KEY=your_subscription_key_here
   ```
   Also create and commit `.env.example` with placeholder values (no real secrets).

3. **Run the backend**
   ```bash
   node server.js
   ```
   Or with nodemon (if installed):
   ```bash
   npx nodemon server.js
   ```

4. **Open the frontend**
   - If it's a static site, open `index.html` with Live Server or your server routes it.

## Scripts
Add useful scripts to `package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## Deployment
- **Static frontend only**: GitHub Pages, Netlify, Vercel.
- **Node/Express backend**: Render, Railway, Fly.io, or a VPS. Remember to set env vars on the platform.

## License
Choose a license (MIT is common).