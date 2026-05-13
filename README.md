# 🎟️ Online Event Registration System
### MERN Stack · MongoDB + Express + React + Node.js

A simple full-stack CRUD application where users can register for events.
Their details are stored in MongoDB. Deployable on AWS EC2 in minutes.

---

## 📁 Project Structure

```
event-registration/
├── backend/
│   ├── models/
│   │   └── Registration.js     ← Mongoose schema
│   ├── routes/
│   │   └── registrations.js    ← All CRUD routes
│   ├── .env                    ← MongoDB URI + Port
│   ├── package.json
│   └── server.js               ← Express entry point
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js              ← All UI + CRUD logic
│   │   └── index.js
│   └── package.json
├── deploy.sh                   ← One-click EC2 deploy
└── README.md
```

---

## 🔌 API Endpoints (CRUD)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/registrations`     | Create new registration |
| GET    | `/api/registrations`     | Get all registrations   |
| GET    | `/api/registrations/:id` | Get one registration    |
| PUT    | `/api/registrations/:id` | Update registration     |
| DELETE | `/api/registrations/:id` | Delete registration     |
| GET    | `/api/health`            | Health check            |

---

## ☁️ Deploy on AWS EC2

### Step 1 — Launch EC2 Instance
- AMI: **Ubuntu 22.04 LTS**
- Instance type: **t2.micro** (free tier)
- Security Group — open these ports:
  - `22`   → SSH
  - `5000` → App
  - `80`   → HTTP (optional)

### Step 2 — SSH into EC2
```bash
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### Step 3 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/event-registration.git
cd event-registration
```

### Step 4 — Run deploy script
```bash
chmod +x deploy.sh
./deploy.sh
```

### Step 5 — Open in browser
```
http://YOUR_EC2_PUBLIC_IP:5000
```

---

## 💻 Run Locally

```bash
# Terminal 1 — Backend
cd backend
npm install
node server.js

# Terminal 2 — Frontend
cd frontend
npm install
npm start        # opens on http://localhost:3000
```

---

## 📋 Features
- ✅ Register for an event (Create)
- ✅ View all registrations in a table (Read)
- ✅ Edit any registration (Update)
- ✅ Delete a registration (Delete)
- ✅ Live stats — count per event
- ✅ Form validation
- ✅ Responsive UI — no extra CSS library needed
