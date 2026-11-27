# Production MERN Stack Portfolio — Samardi Nageswararao (@nagesh)

> A modern, production-grade personal portfolio built with MongoDB, Express, React 18, Node.js, and Socket.IO. Features dynamic typing hero, orbiting MERN architecture visual, CareerEzi verified metrics, animated counters, interactive project modals, slow-scrolling credential marquee, real-time WebSocket guestbook, and an authenticated admin control center.

---

## 📋 Owner Information (Section 1)
- **Name**: Samardi Nageswararao
- **Handle**: `@nagesh`
- **Role**: Full-Stack Developer (MERN)
- **Program**: Aarohan AI Fellowship 2026, Batch 2026
- **Location**: Chinthapalli, Andhra Pradesh, India
- **Status**: Open to full-time roles
- **Languages**: Telugu, English, Hindi
- **About**: Technology enthusiast, learner, creative project builder
- **CareerEzi Verified Stats**: 12 problems solved, 16 certificates, 12,512 career points, 5-day longest streak, rank Master
- **GitHub**: [https://github.com/nagesh855/NAGESH855.git](https://github.com/nagesh855/NAGESH855.git)
- **Education**: BA (Telugu), Government Degree College, Paderu, Andhra University, May 2019 to May 2022, 75%
- **Achievement**: Aarohan Hackathon, Sep 2026
- **Skills Verified (CareerEzi)**: HTML, CSS, JavaScript, Python
- **Additional Skills**: SQL, ReactJS, NodeJS, ExpressJS, MongoDB, VS Code, Anti-gravity

---

## 🗂️ Project Directory Structure

```
protfolio/
├── package.json               # Root scripts (dev, server, client, seed, build)
├── .env.example               # Root environment variables guide
├── .gitignore                 # Standard git ignore definitions
├── README.md                  # Detailed deployment and configuration docs
├── server/
│   ├── .env                   # Server environment settings
│   ├── .env.example           # Example server variables
│   ├── package.json           # Server dependencies & scripts
│   └── src/
│       ├── config/
│       │   └── db.js          # MongoDB connection handler with Mongoose
│       ├── controllers/
│       │   └── index.js       # REST route handlers & auth business logic
│       ├── middleware/
│       │   └── auth.js        # JWT verification middleware
│       ├── models/
│       │   ├── Profile.js     # User profile and career stats schema
│       │   ├── Project.js     # Portfolio projects schema
│       │   ├── Certificate.js # Verified credentials schema
│       │   └── Message.js     # Guestbook notes schema
│       ├── routes/
│       │   └── api.js         # API routes with express-validator & rate limiting
│       ├── seed.js            # Single source of truth database seeder
│       └── index.js           # Express app & Socket.IO server initialization
└── client/
    ├── .env                   # Client environment variables
    ├── .env.example           # Client env template
    ├── index.html             # SEO meta tags, Google Fonts (Syne, DM Sans)
    ├── package.json           # React 18, Vite & client dependencies
    ├── vite.config.js         # Vite bundler configuration
    ├── public/
    │   └── favicon.svg        # Custom branded vector SVG favicon
    └── src/
        ├── assets/            # Place profile.jpg here
        ├── components/
        │   ├── Avatar.jsx           # Circular photo with fallback to 'SN'
        │   ├── Typewriter.jsx       # Dynamic cycling typewriter effect
        │   ├── OrbitHero.jsx        # Spinning MERN nodes with upright labels
        │   ├── AnimatedCounter.jsx  # Intersection-observer number animator
        │   └── ProjectModal.jsx     # Detailed project inspection modal
        ├── pages/
        │   ├── PortfolioHome.jsx    # Public one-page portfolio experience
        │   └── AdminDashboard.jsx   # Secured admin management & moderation
        ├── services/
        │   └── api.js               # REST client API integration
        ├── App.jsx                  # Main routing, theme manager & socket listener
        ├── index.css                # Pure CSS system (CSS variables, light & dark)
        └── main.jsx                 # React root renderer
```

---

## 🚀 Quick Start (Local Setup)

### 1. Install Dependencies
Run the following from the root workspace folder:
```bash
npm install
npm --prefix server install
npm --prefix client install
```
*(Or simply run `npm run install:all`)*

### 2. Configure Environment Variables
Copy the `.env.example` files to `.env`:
- **Server** (`server/.env`):
  ```env
  PORT=5000
  NODE_ENV=development
  MONGO_URI=mongodb://localhost:27017/portfolio
  CLIENT_URL=http://localhost:5173
  JWT_SECRET=production_ready_super_secret_jwt_key_2026_snagesh
  ADMIN_EMAIL=nagesh@example.com
  ADMIN_PASSWORD=AdminSecurePassword123!
  ```
- **Client** (`client/.env`):
  ```env
  VITE_API_URL=http://localhost:5000
  ```

### 3. Run the Database Seeder
To populate MongoDB with your exact data, projects, certificates, and metrics:
```bash
npm run seed
```

### 4. Start the Application
Run both backend Express + Socket.IO and the Vite frontend with one command:
```bash
npm run dev
```
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)
- Admin Portal: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## 🌐 How to Get a Free MongoDB Atlas URI

If you do not have a local MongoDB service running, set up a free MongoDB Atlas cluster:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and create a free account.
2. Build a free **M0 Shared Cluster**.
3. Under **Security → Database Access**, add a new database user (e.g., username `nagesh`, secure password).
4. Under **Security → Network Access**, add IP address `0.0.0.0/0` (allow from anywhere).
5. Click **Connect → Drivers (Node.js)** and copy your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
6. Paste this URI into `server/.env` under `MONGO_URI`.
7. Run `npm run seed` to load all your data into Atlas.

---

## 🖼️ How to Replace Your Profile Photo

1. Place your photo image file at:
   ```
   client/src/assets/profile.jpg
   ```
2. The `Avatar` component (`client/src/components/Avatar.jsx`) will automatically detect it and render it in the center of the rotating MERN orbit.
3. If no photo is found or if the file cannot be loaded, it will seamlessly fall back to an elegant gradient circle with the initials **"SN"**.

---

## ✍️ How to Edit Your Content in One Place

All your personal details, project details, CareerEzi stats, and certificates are located in:
```
server/src/seed.js
```
- Open `server/src/seed.js` to change your bio, add project descriptions, or rename certificates.
- After editing, re-run `npm run seed` to update your database.
- You can also log in to `/admin` using your admin credentials to create, update, or delete projects directly from the web interface.

---

## ☁️ Deployment Guide

### A. Deploy Backend on Render
1. Push your repository to GitHub.
2. Sign in to [Render](https://render.com/) and click **New + → Web Service**.
3. Connect your GitHub repository.
4. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add the following **Environment Variables** in Render:
   - `PORT`: `5000` (or leave default assigned by Render)
   - `NODE_ENV`: `production`
   - `MONGO_URI`: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority`
   - `CLIENT_URL`: `https://your-portfolio.vercel.app` (your frontend Vercel URL)
   - `JWT_SECRET`: `your_random_32_character_secret_string`
   - `ADMIN_EMAIL`: `nagesh@example.com`
   - `ADMIN_PASSWORD`: `your_secure_admin_password`
6. Click **Deploy**. Copy the backend URL (e.g. `https://portfolio-backend.onrender.com`).

### B. Deploy Frontend on Vercel
1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Select your repository.
3. Set:
   - **Root Directory**: `client`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In **Environment Variables**, add:
   - `VITE_API_URL`: `https://portfolio-backend.onrender.com` (your Render backend URL)
5. Click **Deploy**. Your portfolio is now live with real-time WebSockets and full REST capability!

---

## 🔒 Security Best Practices Implemented
- **Helmet**: Secures HTTP headers against well-known web vulnerabilities.
- **Strict CORS**: Configured to accept incoming connections from `CLIENT_URL`.
- **Express-Rate-Limit**: Throttles public guestbook writes and login attempts to defend against spam and brute-force attacks.
- **Express-Validator**: Validates and escapes user inputs before persistence.
- **JWT & Password Security**: Admin credentials stored safely with hashed password comparison support and secure token signatures.
