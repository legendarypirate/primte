# PRIME — public website (Next.js)

The prime.mn club website: IPSC Action Air Mongolia. Converted from the single-file HTML site
(`prime-website-source`) to Next.js 16 App Router + TypeScript. Design, text and behaviour are unchanged.

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3152
npm run build && npm start   # production
npm run typecheck            # tsc --noEmit
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Нүүр (hero slideshow, featured courses, events, rules) |
| `/about` | Танилцуулга |
| `/surgalt` | Сургалт — all programmes with filters |
| `/surgalt/trial`, `/surgalt/course1`, `/surgalt/course2`, `/surgalt/junior` | Course detail pages |
| `/temtseen` | Тэмцээн |
| `/durem` | Спортын дүрэм |
| `/durem/safety`, `/durem/zevseg`, `/durem/course-design`, `/durem/levels`, `/durem/dq` | Rule sub-pages |
| `/gishuunchlel` | Гишүүнчлэл |
| `/login`, `/account` | Нэвтрэх / Миний бүртгэл |

Old hash links from the one-page site (`/#/surgalt/course1`) are redirected to the new routes.

## Structure

```
src/
  app/                     one folder per route (page.tsx = server component, static)
    layout.tsx             <html>, fonts, Header/Footer, providers
    template.tsx           page-enter animation on navigation
    globals.css            all styles (ported 1:1 from the old site)
  components/
    Header.tsx             nav, active link, phone menu, login/account label
    Footer.tsx
    HeroSlides.tsx         home slideshow (5 s)
    CourseCards.tsx        HomeCourses + CourseCatalog (filters, cards)
    RegisterModal.tsx      registration popup: Course 1/2, Trial, Junior forms (stepped)
    LoginView.tsx          login / signup / forgot password
    AccountView.tsx        "Миний бүртгэл"
    Explorer.tsx           division + level explorers (tabs)
    DivisionQuiz.tsx       "Аль ангилал надад тохирох вэ?"
    CountUp.tsx, CopyButton.tsx, HashHandler.tsx, CurrentYear.tsx
    providers/             AuthProvider (user + registrations), RegisterProvider (popup)
  lib/
    courses.ts             course data (prices, text) — edit here
    config.ts              endpoints, Google Form ids
    validate.ts            form validation rules
public/images/             photos + division gun images
```

Any element with `data-register="trial|c1|c2|junior"` opens the registration popup, including links
inside the static page content.

## Settings (`.env.local`)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_REGISTRATION_ENDPOINT` | Registration forms are POSTed here (Apps Script / n8n / Make webhook). Empty = confirmation screen only. |
| `NEXT_PUBLIC_AUTH_ENDPOINT` | Login API: `POST {action:'login'\|'signup'\|'forgot', ...}` → `{ok, name, email, phone, error}`. Empty = demo mode (any password works, user kept in this browser only). |

To send Course 1 registrations straight into the club's Google Form, fill in the `entry.XXXX` ids in
`src/lib/config.ts` (`GOOGLE_FORMS`).

## Notes

- Page content is mostly inline styles, carried over from the original design so nothing shifts visually.
- Fonts (Montserrat, Inter) load from Google Fonts in `layout.tsx`, because inline styles reference them by name.
