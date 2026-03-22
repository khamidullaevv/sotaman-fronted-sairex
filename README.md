# Sotaman - Real Estate Platform

A production-ready fullstack real estate marketplace built with **Next.js 14**, **TypeScript**, **PostgreSQL**, **Prisma**, and **Mapbox**.

## 🚀 Features

### Core

- ✅ User authentication with JWT (User, Seller, Agent, Admin roles)
- ✅ Property listing management (Buy, Sell, Rent, Investment)
- ✅ Advanced filtering and search
- ✅ Interactive map with clustering (Mapbox)
- ✅ Favorites/Wishlist system
- ✅ Property viewing requests
- ✅ Reviews and ratings

### Advanced

- 🤖 AI-powered descriptions (OpenAI integration)
- 📊 Investment property analysis
- 💰 Price per m² analytics
- 🗺️ Heat map for price density
- 📱 Responsive mobile-first design
- 🌙 Dark/Light theme support

## 🛠️ Tech Stack

| Layer                | Technology                                                             |
| -------------------- | ---------------------------------------------------------------------- |
| **Frontend**         | Next.js 14 (App Router), React 19, TypeScript, Tailwind CSS, ShadCN UI |
| **State Management** | Zustand                                                                |
| **Forms**            | React Hook Form + Zod validation                                       |
| **Backend**          | Next.js Route Handlers (REST API)                                      |
| **Database**         | PostgreSQL + Prisma ORM                                                |
| **Maps**             | Mapbox GL JS                                                           |
| **AI**               | OpenAI API                                                             |
| **Authentication**   | JWT + bcryptjs                                                         |
| **Deployment**       | Docker, GitHub Actions, Vercel                                         |

## 📋 Prerequisites

- **Node.js** 18+ or 20+
- **npm** or **yarn**
- **Docker & Docker Compose** (for local PostgreSQL)
- **PostgreSQL** 15+ (or use Docker)

### API Keys Required

1. **Mapbox** - [Get token](https://account.mapbox.com/tokens/)
2. **OpenAI** - [Get API key](https://platform.openai.com/account/api-keys)

## ⚙️ Local Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd sotaman-fronted

# Install dependencies
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Edit `.env.local`:**

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sotaman_db"

# JWT
JWT_SECRET="your_super_secret_key_here"
JWT_EXPIRATION="7d"

# Mapbox (from https://account.mapbox.com/tokens/)
NEXT_PUBLIC_MAPBOX_TOKEN="pk.eyJ1IjoieW91ci1hY2NvdW50IiwiYSI6ImNs...}"

# OpenAI (from https://platform.openai.com/account/api-keys)
OPENAI_API_KEY="sk-..."

# API URL
NEXT_PUBLIC_API_URL="http://localhost:3000"
NODE_ENV="development"
```

### 3. Start PostgreSQL

```bash
# Using Docker Compose
docker-compose up -d

# Verify connection
# Visit http://localhost:8080 (Adminer) to check database
```

### 4. Set Up Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database with test data (150 properties)
npm run prisma:seed

# (Optional) Open Prisma Studio
npm run prisma:studio
```

### 5. Start Development Server

```bash
npm run dev
```

Navigate to `http://localhost:3000` 🎉

## 📁 Project Structure

```
app/
├── (public)/              # Public pages (no auth required)
│   ├── page.tsx           # Home page
│   ├── listing/           # Catalog/search page
│   └── property/[id]/     # Property detail page
├── (auth)/                # Auth pages (login, register)
├── (dashboard)/           # Protected pages (user dashboard, seller cabinet)
├── api/                   # REST API Route Handlers
│   ├── auth/              # Login, register, refresh token
│   ├── properties/        # Property CRUD
│   ├── search/            # Search & filters
│   ├── map/               # Map clustering
│   ├── favorites/         # Favorites management
│   ├── viewing-requests/  # Viewing requests
│   └── ai/                # AI endpoints
└── layout.tsx             # Root layout

components/               # Reusable UI components
├── property-card.tsx
├── filter-panel.tsx
├── map-view.tsx
├── image-gallery.tsx
└── ...

features/                 # Feature-specific logic
├── auth-provider.tsx
├── favorites-logic.ts
└── ...

store/                    # Zustand stores
├── auth.ts
├── filters.ts
├── ui.ts
└── favorites.ts

lib/                      # Utilities & helpers
├── api-client.ts
├── jwt.ts
├── password.ts
└── utils.ts

types/                    # TypeScript definitions
└── index.ts

prisma/
├── schema.prisma         # Database schema
└── seed.ts              # Seed script

public/                   # Static assets
```

## 🔐 Authentication

### User Roles

- **USER** - Browse, save favorites, request viewings
- **SELLER** - Create listings, manage properties
- **AGENT** - Create listings on behalf of sellers, full CRM
- **ADMIN** - Manage users, moderate content

### Test Credentials

After seeding:

```
Admin:   admin@sotaman.com / admin123
Seller:  seller@sotaman.com / seller123
Agent:   agent@sotaman.com / agent123
User(1): user1@sotaman.com / user123
```

## 📚 API Documentation

### Authentication

```bash
# Register
POST /api/auth/register
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123",
  "role": "USER"
}

# Login
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
# Returns: { accessToken: "jwt_token..." }

# Refresh token
POST /api/auth/refresh
```

### Properties

```bash
# List properties with filters
GET /api/properties?minPrice=1000000&maxPrice=5000000&city=Moscow&type=APARTMENT

# Get single property
GET /api/properties/:id

# Create property (requires auth)
POST /api/properties
{ property data }

# Update property
PUT /api/properties/:id
{ updated data }

# Delete property
DELETE /api/properties/:id
```

### Favorites

```bash
# Add to favorites
POST /api/favorites/:propertyId

# Remove from favorites
DELETE /api/favorites/:propertyId

# Get user favorites
GET /api/favorites
```

### Map

```bash
# Get clustered properties for map
GET /api/map/tiles?minZoom=0&maxZoom=18&bounds=...
```

### Search

```bash
# Free text search
POST /api/search
{ "query": "luxury apartment Moscow" }
```

### AI Features

```bash
# Enhance property description
POST /api/ai/enhance-description
{ "propertyId": "...", "description": "..." }

# Estimate property price
POST /api/ai/estimate-price
{ "propertyId": "..." }
```

## 🚀 Building for Production

### Local Build

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Start production server
npm start
```

### Deploy to Vercel

1. **Connect GitHub repository**

   ```bash
   git push origin main
   ```

2. **Set environment variables** in Vercel dashboard:
   - DATABASE_URL (PostgreSQL connection)
   - JWT_SECRET
   - NEXT_PUBLIC_MAPBOX_TOKEN
   - OPENAI_API_KEY
   - NODE_ENV=production

3. **Deploy**
   ```bash
   vercel deploy --prod
   ```

### Deploy with Docker

```bash
# Build Docker image
docker build -t sotaman:latest .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="..." \
  sotaman:latest
```

## 📊 Database Schema

### Core Models

- **User** - User accounts with roles
- **Agent** - Agent profiles with ratings
- **Property** - Raw property data
- **Listing** - Published listings (sale/rent/investment)
- **Image** - Property images
- **Review** - User reviews
- **Favorite** - Saved properties
- **ViewingRequest** - Appointment requests
- **Message** - User messages

See `prisma/schema.prisma` for full schema.

## 🧪 Testing

### Manual Testing Checklist

- [ ] Registration/Login works
- [ ] Protected routes redirect to login
- [ ] Filter properties by price/type/city
- [ ] Toggle list/grid/map views
- [ ] Save property to favorites
- [ ] Request viewing
- [ ] Dark/Light theme toggle
- [ ] Mobile responsive (test on smaller screens)

### Run Lint & Type Check

```bash
npm run lint       # ESLint
npm run type-check # TypeScript
```

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push: `git push origin feature/amazing-feature`
4. Open Pull Request

## 📝 Database Migrations

### Create new migration

```bash
npm run prisma:migrate
```

(Choose migration name when prompted)

### View migration history

```bash
npx prisma migrate status
```

### Reset database (⚠️ deletes data)

```bash
npx prisma migrate reset
```

## 🐛 Debugging

### View database in GUI

```bash
npm run prisma:studio
```

Opens Prisma Studio at `http://localhost:5555`

### Docker logs

```bash
docker-compose logs postgres  # Database logs
docker-compose logs adminer   # Admin panel logs
```

### Next.js debug mode

```bash
DEBUG=* npm run dev
```

## 📚 Useful Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [Mapbox Docs](https://docs.mapbox.com)
- [OpenAI API](https://platform.openai.com/docs/api-reference)

## 📄 License

MIT © 2024 Sotaman

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Advanced messaging/chat
- [ ] Virtual tours (3D/360)
- [ ] Mobile app (React Native)
- [ ] Advanced ML predictions
- [ ] Video calls for viewings
- [ ] Payment integration (Stripe)
- [ ] Multi-language support
- [ ] Admin dashboard

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Happy coding! 🚀**
