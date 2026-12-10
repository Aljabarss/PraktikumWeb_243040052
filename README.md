# StokUKM (Tugas Terstruktur Modul 4)

Inventaris barang UKM dengan Next.js 16 (App Router, JavaScript).

- **API publik:** DummyJSON Products (`/referensi`, Server Component + `loading.js` + `error.js`)
- **API sendiri:** `/api/barang` (GET, POST) dan `/api/barang/[id]` (GET, PATCH, DELETE)
- **UI:** `app/components/InventarisClient.js` (Client Component)

## Cara menjalankan

Proyek ini sudah lengkap (ada package.json). Pastikan Node.js minimal 20.9 (`node -v`).

```bash
cd stokukm
npm install
npm run dev
```

Buka http://localhost:3000. Impor `postman/StokUKM.postman_collection.json` ke Postman,
lalu jalankan request 01 s.d. 12 berurutan (data memakai memori server, restart `npm run dev` untuk reset).

## Endpoint

| Metode | URL | Sukses | Galat |
|---|---|---|---|
| GET | /api/barang?cari=&kategori= | 200 | - |
| POST | /api/barang | 201 | 400 |
| GET | /api/barang/:id | 200 | 404 |
| PATCH | /api/barang/:id | 200 | 400, 404 |
| DELETE | /api/barang/:id | 200 | 404 |
