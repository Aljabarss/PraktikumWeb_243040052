// app/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function HomePage() {
  const ukmPilihan = daftarUkm.slice(0, 3);
  const totalDibuka = daftarUkm.filter((u) => u.status === 'Dibuka').length;

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-indigo-700 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-indigo-100">
          Direktori Unit Kegiatan Mahasiswa
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight">
          Temukan UKM yang Cocok untuk Kamu
        </h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Jelajahi {daftarUkm.length} UKM kampus, lihat jadwal dan lokasi
          kegiatannya, lalu daftar sesuai minatmu. Saat ini{' '}
          <strong>{totalDibuka} UKM</strong> sedang membuka pendaftaran.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ukm"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Lihat Daftar UKM
          </Link>
          <Link
            href="/cara-bergabung"
            className="rounded-lg border border-indigo-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            Cara Bergabung
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">UKM Pilihan</h2>
          <Link
            href="/ukm"
            className="text-sm font-medium text-indigo-700 hover:underline"
          >
            Semua UKM &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {ukmPilihan.map((ukm) => (
            <Link
              key={ukm.slug}
              href={`/ukm/${ukm.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                {ukm.ikon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{ukm.nama}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {ukm.deskripsi}
              </p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {ukm.kategori}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
