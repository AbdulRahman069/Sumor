# Sumor Photography — Production-Ready Portfolio

A luxury photography portfolio website built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

---

## ✨ Features

- **Public Website**: Homepage, Services, Reviews, Contact pages
- **Admin Dashboard**: Full CMS for managing all content
- **Callback Lead Popup**: Triggers at 10s or 50% scroll
- **JWT Authentication**: Secure admin login
- **S3 Media Uploads**: Cloud image storage
- **WhatsApp Button**: Floating chat button
- **Google Maps**: Studio location embed
- **SEO Optimized**: Sitemap, OpenGraph, structured metadata
- **Rate Limiting**: Form submission protection
- **Responsive**: Mobile, tablet, desktop

---

## 🗂 Project Structure

```
sumor/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Homepage
│   │   ├── services/page.tsx           # Services page
│   │   ├── reviews/page.tsx            # Reviews page
│   │   ├── contact/page.tsx            # Contact page
│   │   ├── admin/
│   │   │   ├── login/page.tsx          # Admin login
│   │   │   ├── dashboard/page.tsx      # Admin dashboard
│   │   │   ├── homepage/page.tsx       # Homepage editor
│   │   │   ├── services/page.tsx       # Services manager
│   │   │   ├── reviews/page.tsx        # Reviews manager
│   │   │   ├── messages/page.tsx       # Contact messages
│   │   │   ├── leads/page.tsx          # Callback leads
│   │   │   └── media/page.tsx          # Media library
│   │   └── api/
│   │       ├── auth/                   # Login, logout, me
│   │       ├── contact/                # Contact form
│   │       ├── leads/                  # Callback leads
│   │       ├── services/               # Services CRUD
│   │       ├── reviews/                # Reviews CRUD
│   │       ├── homepage/               # Homepage content
│   │       └── media/                  # File uploads
│   ├── components/
│   │   ├── public/                     # Public-facing components
│   │   └── admin/                      # Admin components
│   ├── lib/
│   │   ├── prisma.ts                   # DB client
│   │   ├── auth.ts                     # JWT utilities
│   │   ├── storage.ts                  # S3 utilities
│   │   ├── validations.ts              # Zod schemas
│   │   ├── rate-limit.ts               # Rate limiting
│   │   └── utils.ts                    # Helpers
│   ├── middleware.ts                    # Auth middleware
│   └── types/
├── prisma/
│   ├── schema.prisma                   # Database schema
│   └── seed.ts                         # Seed data
├── .env.example
├── Dockerfile
├── docker-compose.yml
└── vercel.json
```

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- Node.js 20+
- PostgreSQL 14+
- npm or yarn

### 2. Clone and Install
```bash
git clone <repo-url>
cd sumor
npm install
```

### 3. Environment Setup
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/sumor_db"
JWT_SECRET="generate-with-openssl-rand-base64-32"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# For S3 storage (use MinIO for local dev)
S3_ACCESS_KEY_ID="your-access-key"
S3_SECRET_ACCESS_KEY="your-secret-key"
S3_BUCKET_NAME="sumor-media"
S3_REGION="ap-south-1"
S3_ENDPOINT="https://s3.amazonaws.com"
NEXT_PUBLIC_S3_BASE_URL="https://your-bucket.s3.amazonaws.com"
```

### 4. Database Setup
```bash
# Create database
createdb sumor_db

# Run migrations
npx prisma migrate dev --name init

# Generate client
npx prisma generate

# Seed data (creates admin user + sample services/reviews)
npm run db:seed
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` for the public site.
Visit `http://localhost:3000/admin` for the admin panel.

**Default admin credentials:**
- Email: `admin@sumor.com`
- Password: `admin123`

---

## ☁️ Deployment on Vercel

### 1. Database Setup (Neon or Supabase recommended)
- Create a PostgreSQL database on [Neon.tech](https://neon.tech) (free tier)
- Copy the connection string

### 2. S3 Storage Setup
- **AWS S3**: Create a bucket, IAM user with S3 permissions
- **Cloudflare R2**: Create bucket (S3-compatible, cheaper)
- Set CORS policy to allow your domain

### 3. Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add S3_ACCESS_KEY_ID
# ... (add all env vars from .env.example)
```

### 4. Run Migrations on Production
```bash
# Via Vercel CLI after deployment
vercel env pull .env.local
npx prisma migrate deploy
npm run db:seed
```

### 5. Or use Vercel's Build Command
Add to `vercel.json` build command:
```
"buildCommand": "prisma generate && prisma migrate deploy && next build"
```

---

## 🐳 Docker Deployment

```bash
# Copy env file
cp .env.example .env
# Edit .env with production values

# Build and start
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run db:seed
```

---

## 🗄 Database Schema

| Table | Description |
|-------|-------------|
| `User` | Admin users with hashed passwords |
| `Service` | Photography services with images |
| `Review` | Client testimonials |
| `ContactMessage` | Contact form submissions |
| `CallbackLead` | Popup callback requests |
| `Media` | Uploaded media files |
| `HomepageContent` | Editable homepage text |

---

## 🔐 Security Features

- **JWT Tokens**: 7-day expiry, httpOnly cookies
- **Bcrypt**: Password hashing (cost factor 12)
- **Rate Limiting**: 
  - Login: 5 attempts / 15 minutes
  - Contact form: 3 submissions / hour
  - Leads: 2 submissions / hour
- **Input Validation**: Zod schemas on all inputs
- **Route Protection**: Middleware on all `/admin/*` routes
- **CSRF**: SameSite cookie policy

---

## 🎨 Customization

### Brand Colors
Edit `tailwind.config.ts`:
```ts
colors: {
  gold: { 500: '#D4AF37' }, // Change accent color
}
```

### Fonts
Edit `src/app/globals.css` Google Fonts import.

### Contact Info
Edit `src/components/public/Footer.tsx` and `src/app/contact/page.tsx`.

### WhatsApp Number
Edit `src/components/public/WhatsAppButton.tsx`:
```ts
const phoneNumber = '+919876543210'; // Change to your number
```

### Services
Seed data in `prisma/seed.ts` or manage via Admin → Services.

---

## 📦 Production Checklist

- [ ] Change admin password after first login
- [ ] Set strong `JWT_SECRET` (min 32 chars)
- [ ] Configure S3 bucket with proper CORS
- [ ] Set `NEXT_PUBLIC_APP_URL` to your domain
- [ ] Enable HTTPS on your domain
- [ ] Set up database backups
- [ ] Configure custom domain in Vercel
- [ ] Update Google Maps embed with your location
- [ ] Update WhatsApp number
- [ ] Update contact information in Footer and Contact page
- [ ] Add real photography images via Admin → Media
- [ ] Review and update all seeded content

---

## 🛠 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio (visual DB browser)
npm run db:migrate   # Run database migrations
npm run db:generate  # Regenerate Prisma client
```

---

## 📝 License

MIT © Sumor Photography
