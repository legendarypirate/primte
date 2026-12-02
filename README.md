# PRIME Admin + API

Backend and admin dashboard for the PRIME airsoft club app.

## Stack

- **API** — Node.js, Express, Sequelize, PostgreSQL (`back/`)
- **Admin + public website** — Next.js (`admin/`)
  - admin panel: `src/app/(admin)/` (shadcn/ui, Tailwind)
  - public prime.mn site: `src/app/(site)/` (own root layout and CSS, no Tailwind)

## Setup

### 1. API

```bash
cd back
cp .env.example .env   # edit with your DB credentials
npm install
npm run seed   # requires Cloudinary env vars; uses images in back/seed-assets/
npm run dev
```

API runs at http://localhost:3151

### 2. Admin

```bash
cd admin
npm install
npm run dev
```

Admin runs at http://localhost:3150

Set `NEXT_PUBLIC_API_URL` in `admin/.env.local` if the API is not on `http://localhost:3151`.

### Public website

The website is part of the admin app (same server, port 3150):

| URL | Page |
| --- | --- |
| `/` | Home |
| `/about`, `/surgalt` (+ `/trial`, `/course1`, `/course2`, `/junior`), `/temtseen`, `/durem` (+ `/safety`, `/zevseg`, `/course-design`, `/levels`, `/dq`), `/gishuunchlel` | Site pages |
| `/nevtrekh`, `/account` | Members' login / account (`/login` is the admin login) |

- Code: `admin/src/app/(site)/`, `admin/src/components/web/`, `admin/src/lib/web/` (course data in `lib/web/courses.ts`)
- Styles: `admin/src/app/(site)/site.css` — kept separate from the admin's Tailwind via multiple root layouts
- Settings: `NEXT_PUBLIC_REGISTRATION_ENDPOINT`, `NEXT_PUBLIC_AUTH_ENDPOINT` in `admin/.env.local` (see `admin/.env.example`)

## v2 Parent App API

- `POST /api/auth/parent/login` — `{ phone, code }`
- `GET /api/app/parent/home` — parent dashboard + children
- `GET /api/app/parent/children/:id` — child detail
- `GET /api/app/parent/children/:id/attendance|progress|purchases`
- `POST /api/app/parent/wallet/topup` — start QPay top-up
- `POST /api/app/parent/wallet/topup/:id/confirm` — confirm payment
- Admin: `GET/POST /api/admin/parents`

## Notes

- Seed data creates default admin, member, and parent accounts — change passwords before production.
- Parent login after seed: `+97699112233` / `99112233`
- The Flutter mobile app lives in a separate repository.
