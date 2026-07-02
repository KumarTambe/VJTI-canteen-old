# VJTI Canteen Discussion Board 🍽️

A real-time canteen discussion platform built for VJTI students to rate dishes, check wait times, and chat about what's being served — all in one place.

## 🔗 Live Demo
[Coming soon — add your deployed URL here]

## 📸 Screenshots
[Add screenshots of your app here]

---

## 💡 Problem Statement

VJTI's canteen serves 1000+ students daily. There was no way to:
- Know how long a dish would take before queuing
- See which dish was popular at a given time
- Share feedback with other students about food quality

This app solves all three problems in one place.

---

## ✨ Features

- **Dish Ratings** — Students can rate any dish from 1 to 5 stars; average rating updates live
- **Wait Times** — Each dish shows estimated wait time so you plan your break better
- **Per-dish Chatroom** — Every dish has its own discussion thread; comment, share opinions, warn others
- **Trending Dishes** — Dashboard shows what's getting the most activity in the last 24 hours
- **Admin Panel** — Admin can add or remove dishes and moderate messages
- **Auto-refresh** — Chatroom refreshes every 5 seconds so you see new messages without reloading
- **No signup needed** — Students just pick a username and start using the app immediately

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla HTML, CSS, JavaScript |
| Backend | Node.js + Express.js |
| Database | SQLite (via sql.js — pure JS, no native deps) |
| Hosting | Render (backend) |

---

## 🏗️ Project Structure

```
vjti-canteen/
├── server.js              # Express server entry point
├── database/
│   ├── init.js            # Database initialization and schema
│   └── seeds.js           # Initial dish data
├── models/
│   ├── User.js            # User model
│   ├── Dish.js            # Dish model
│   ├── Message.js         # Message model
│   └── Rating.js          # Rating model
├── controllers/
│   ├── authController.js  # Login and registration logic
│   ├── dishController.js  # Dish fetching logic
│   ├── chatController.js  # Message and rating logic
│   └── adminController.js # Admin operations
├── routes/
│   ├── auth.js            # /api/auth routes
│   ├── dishes.js          # /api/dishes routes
│   ├── chat.js            # /api/chat routes
│   └── admin.js           # /api/admin routes
├── middleware/
│   └── auth.js            # Admin authentication middleware
└── public/
    ├── index.html         # Login page
    ├── dashboard.html     # Main dish listing page
    ├── chatroom.html      # Per-dish chatroom page
    ├── css/style.css      # Styling
    └── js/
        ├── auth.js        # Login page logic
        ├── dashboard.js   # Dashboard page logic
        └── chatroom.js    # Chatroom page logic
```

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+
- npm

### Steps

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/vjti-canteen.git
cd vjti-canteen

# Install dependencies
npm install

# Set environment variables (optional)
cp .env.example .env
# Edit .env if you want a custom admin password

# Start the server
npm start
```

Visit `http://localhost:3000`

**Student login:** Just enter any username (no password needed)  
**Admin login:** Username `vjti_admin`, password from your `.env` file

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
ADMIN_PASSWORD=your_secure_password_here
```

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the server runs on |
| `ADMIN_PASSWORD` | `vjti@canteen123` | Admin login password |

---

## 🌐 Deploying to Render

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set these values:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variable: `ADMIN_PASSWORD` → your secure password
6. Deploy

---

## 📡 API Reference

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Login as student or admin |

### Dishes
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dishes` | Get all dishes |
| GET | `/api/dishes/trending` | Get top 5 trending dishes |
| GET | `/api/dishes/category/:category` | Get dishes by category |

### Chat
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/chat/:dishId` | Get messages for a dish |
| POST | `/api/chat/:dishId` | Post a message |
| POST | `/api/chat/:dishId/rate` | Rate a dish |
| GET | `/api/chat/:dishId/rating` | Get your rating for a dish |

### Admin (requires admin auth)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/add-dish` | Add a new dish |
| DELETE | `/api/admin/delete-dish/:id` | Delete a dish |
| DELETE | `/api/admin/delete-message/:id` | Delete a message |

---

## 🔮 Future Improvements

- [ ] JWT-based authentication for proper stateless auth
- [ ] Real-time updates via WebSockets instead of polling
- [ ] Image uploads for dishes
- [ ] Push notifications for new messages
- [ ] Mobile app version
- [ ] Migrate to PostgreSQL for production scale

---

## 👨‍💻 Author

Built by a VJTI MCA student as a portfolio project.  
Connect on [LinkedIn](https://linkedin.com/in/YOUR_PROFILE)
