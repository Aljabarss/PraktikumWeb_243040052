# UKMKu — Direktori UKM Kampus

Tugas Terstruktur Praktikum Web Modul 3 (Next.js 16 + App Router).

```bash
npm install
npm run dev   # http://localhost:3000
```

| Syarat tugas | Lokasi |
|---|---|
| Root Layout + Active Link (`usePathname`) | `app/layout.js`, `components/Navbar.jsx` |
| Minimal 3 halaman statis | `/` , `/tentang`, `/cara-bergabung`, `/kontak` |
| 1 Nested Layout | `app/ukm/layout.js` |
| 1 Dynamic Route (`await params`) | `app/ukm/[slug]/page.js` |
| `not-found.js` | `app/not-found.js` |
| Client Component (`'use client'`) | `Navbar.jsx`, `FilterUkm.jsx`, `TombolMinat.jsx` |
