# SETUP_INSTRUCTIONS.md

## Automatic Setup (Recommended)

### For Linux/macOS:

```bash
cd /home/sairex/Документы/sotaman-fronted
sudo chmod +x setup.sh
sudo ./setup.sh
```

This will:

1. ✅ Install Node.js and npm (if not already installed)
2. ✅ Install all npm dependencies
3. ✅ Provide next steps

---

## Manual Setup

### Step 1: Install Node.js & npm

**Arch Linux:**

```bash
sudo pacman -Syu
sudo pacman -S nodejs npm
```

**Ubuntu/Debian:**

```bash
sudo apt update
sudo apt install nodejs npm
```

**macOS (using Homebrew):**

```bash
brew install node
```

**Verify installation:**

```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

---

### Step 2: Install Project Dependencies

```bash
cd /home/sairex/Документы/sotaman-fronted
npm install
```

Expected output: `added XXX packages in XXs`

---

### Step 3: Set Up Environment Variables

```bash
# Copy template
cp .env.example .env.local

# Edit with your values
nano .env.local  # or use your preferred editor
```

**Required values:**

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Any random string for JWT signing
- `NEXT_PUBLIC_MAPBOX_TOKEN` - Get from https://account.mapbox.com/tokens/
- `OPENAI_API_KEY` - Get from https://platform.openai.com/account/api-keys

---

### Step 4: Install & Start Docker

**Docker & Docker Compose:**

**Arch Linux:**

```bash
sudo pacman -S docker docker-compose
sudo systemctl start docker
sudo usermod -aG docker $USER
# Log out and back in for group changes to take effect
```

**Ubuntu/Debian:**

```bash
sudo apt install docker.io docker-compose
sudo systemctl start docker
sudo usermod -aG docker $USER
# Log out and back in for group changes to take effect
```

**macOS:**

```bash
# Install Docker Desktop from https://www.docker.com/products/docker-desktop
```

**Start PostgreSQL:**

```bash
cd /home/sairex/Документы/sotaman-fronted
docker-compose up -d
```

**Verify PostgreSQL is running:**

```bash
docker-compose ps
# Should show: postgres RUNNING and adminer RUNNING

# Or visit adminer: http://localhost:8080
# - Server: postgres
# - User: postgres
# - Password: postgres
# - Database: sotaman_db
```

---

### Step 5: Initialize Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Create database tables
npm run prisma:migrate

# Seed database with 150 test properties
npm run prisma:seed
```

↳ You should see: `🎉 Database seeding completed!`

---

### Step 6: Start Development Server

```bash
npm run dev
```

✅ **Visit: http://localhost:3000**

---

## 🧪 Verify Everything Works

### 1. Check Frontend Loads

- Open http://localhost:3000
- You should see: "Welcome to Sotaman"

### 2. Check Database

- Open http://localhost:8080 (Adminer)
- Login: `postgres` / `postgres`
- Database: `sotaman_db`
- Tables should exist: users, properties, listings, etc.

### 3. Check Prisma Studio

```bash
npm run prisma:studio
```

- Visit http://localhost:5555
- Browse all database records

### 4. Test API

```bash
# In another terminal
curl http://localhost:3000/api/properties?limit=5
```

---

## 🧑‍💼 Test Credentials

After seeding, you can log in with:

| Role   | Email                | Password    |
| ------ | -------------------- | ----------- |
| Admin  | `admin@sotaman.com`  | `admin123`  |
| Seller | `seller@sotaman.com` | `seller123` |
| Agent  | `agent@sotaman.com`  | `agent123`  |
| User   | `user1@sotaman.com`  | `user123`   |

---

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build            # Build for production
npm start                # Run production build
npm run type-check       # Check TypeScript
npm run lint             # Lint code

# Database
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Create migration
npm run prisma:seed      # Seed database
npm run prisma:studio    # Open Prisma Studio

# Docker
npm run docker:up        # Start PostgreSQL
npm run docker:down      # Stop PostgreSQL

# Code Quality
npm run format           # Format code with Prettier
```

---

## ⚠️ Troubleshooting

### "npm: command not found"

- Node.js/npm not installed
- **Fix**: Run setup.sh or install Node.js manually

### "Error: connect ECONNREFUSED 127.0.0.1:5432"

- PostgreSQL not running
- **Fix**: `docker-compose up -d`

### "ENOENT: no such file or directory, open '.env.local'"

- Environment file not created
- **Fix**: `cp .env.example .env.local`

### "Database connection timeout"

- DATABASE_URL path is wrong
- **Fix**: Check .env.local matches docker-compose config

### "Module not found" errors

- Dependencies not installed
- **Fix**: `rm -rf node_modules && npm install`

### "Prisma Client generation failed"

- Missing @prisma/client
- **Fix**: `npm run prisma:generate`

---

## 📱 Project Locations

- **Frontend**: `/home/sairex/Документы/sotaman-fronted`
- **Database**: PostgreSQL running in Docker on `localhost:5432`
- **Admin UI**: http://localhost:8080 (Adminer)
- **Prisma Studio**: http://localhost:5555
- **App**: http://localhost:3000

---

## 🚀 Next Steps

1. **Explore the UI** - Browse home, catalog, and property pages (placeholder)
2. **Test Backend** - See API routes in `/app/api`
3. **Check Database** - View schema in `prisma/schema.prisma`
4. **Study Code** - Start with `/app/(public)/page.tsx`
5. **Build Features** - Follow Phase 2-7 of the plan

---

## 💡 Tips

- Keep `docker-compose up -d` running while developing
- Use `npm run dev` for hot reload
- Check `.env.local` if API calls fail
- Use Prisma Studio for database debugging
- Run `npm run lint` before committing code

---

✅ **All set! Happy coding! 🎉**
