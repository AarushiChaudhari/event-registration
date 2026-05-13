#!/bin/bash
# =====================================================
#  Event Registration System - AWS EC2 Deploy Script
#  OS: Ubuntu 22.04 LTS
# =====================================================
set -e

echo "================================================"
echo "   Event Registration System - Deployment"
echo "================================================"

# ── 1. Update system ─────────────────────────────────
echo "[1/7] Updating system..."
sudo apt-get update -y && sudo apt-get upgrade -y

# ── 2. Install Node.js 18 ────────────────────────────
echo "[2/7] Installing Node.js 18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
echo "Node: $(node -v) | NPM: $(npm -v)"

# ── 3. Install MongoDB ───────────────────────────────
echo "[3/7] Installing MongoDB..."
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] \
  https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update -y
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
echo "MongoDB status: $(sudo systemctl is-active mongod)"

# ── 4. Install PM2 ───────────────────────────────────
echo "[4/7] Installing PM2 (process manager)..."
sudo npm install -g pm2

# ── 5. Install backend deps ──────────────────────────
echo "[5/7] Installing backend dependencies..."
cd backend
npm install --production
cd ..

# ── 6. Build React frontend ──────────────────────────
echo "[6/7] Building React frontend..."
cd frontend
npm install
npm run build
cd ..

# ── 7. Start with PM2 ────────────────────────────────
echo "[7/7] Starting application with PM2..."
cd backend
pm2 delete event-app 2>/dev/null || true
pm2 start server.js --name "event-app"
pm2 save
pm2 startup | tail -1 | sudo bash || true
cd ..

# ── Open firewall port ───────────────────────────────
sudo ufw allow 5000/tcp 2>/dev/null || true

# ── Done ─────────────────────────────────────────────
PUBLIC_IP=$(curl -s http://checkip.amazonaws.com 2>/dev/null || echo "YOUR_EC2_IP")
echo ""
echo "================================================"
echo "  DEPLOYMENT COMPLETE!"
echo "================================================"
echo ""
echo "  App URL  : http://${PUBLIC_IP}:5000"
echo "  API Test : http://${PUBLIC_IP}:5000/api/health"
echo ""
echo "  PM2 Commands:"
echo "    pm2 status          - check app status"
echo "    pm2 logs event-app  - view logs"
echo "    pm2 restart event-app"
echo "================================================"
