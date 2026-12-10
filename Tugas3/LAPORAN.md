# Laporan Tugas Terstruktur — Modul 3 Next.js 16 & App Router

**Nama / NPM :** ......................
**Kelas :** ......................
**Tema Aplikasi :** UKMKu — Direktori UKM Kampus

## 1. Deskripsi Singkat
(Tulis dengan bahasamu sendiri: apa itu aplikasi ini dan apa gunanya.)

## 2. Struktur Folder
```
app/
├── layout.js              Root Layout (Navbar + footer)
├── page.js                /
├── tentang/page.js        /tentang
├── cara-bergabung/page.js /cara-bergabung
├── kontak/page.js         /kontak
├── not-found.js           404 custom
└── ukm/
    ├── layout.js          Nested Layout (banner info pendaftaran)
    ├── page.js            /ukm
    └── [slug]/page.js     /ukm/robotika, dst. (Dynamic Route)
components/
├── Navbar.jsx      'use client' — Active Link dengan usePathname()
├── FilterUkm.jsx   'use client' — filter kategori + pencarian
└── TombolMinat.jsx 'use client' — tombol minat + hitung peminat
data/ukm.js
```

## 3. Penjelasan Fitur
- **Root Layout & Active Link:** (jelaskan)
- **Nested Layout:** (jelaskan)
- **Dynamic Route & `await params`:** (jelaskan)
- **not-found.js & `notFound()`:** (jelaskan)
- **Server vs Client Component:** (jelaskan kenapa 3 komponen di atas perlu `'use client'` dan halaman lain tidak)

## 4. Screenshot
| Halaman | URL | Screenshot |
|---|---|---|
| Beranda | `/` | (tempel) |
| Daftar UKM | `/ukm` | (tempel) |
| Daftar UKM — filter aktif | `/ukm` | (tempel) |
| Detail UKM | `/ukm/robotika` | (tempel) |
| Cara Bergabung | `/cara-bergabung` | (tempel) |
| Tentang | `/tentang` | (tempel) |
| Kontak | `/kontak` | (tempel) |
| 404 | `/ukm/tidak-ada` | (tempel) |

## 5. Kendala & Solusi
(Tulis kendala yang kamu alami selama mengerjakan.)

## 6. Kesimpulan
(Tulis kesimpulan singkat.)
