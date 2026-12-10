// components/FilterUkm.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FilterUkm({ daftarUkm, daftarKategori }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const [kataKunci, setKataKunci] = useState('');

  const ukmTampil = daftarUkm.filter((ukm) => {
    const cocokKategori =
      kategoriAktif === 'Semua' || ukm.kategori === kategoriAktif;
    const cocokNama = ukm.nama.toLowerCase().includes(kataKunci.toLowerCase());
    return cocokKategori && cocokNama;
  });

  return (
    <div>
      <input
        type="text"
        value={kataKunci}
        onChange={(e) => setKataKunci(e.target.value)}
        placeholder="Cari nama UKM..."
        className="mt-5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
              kategoriAktif === kategori
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Menampilkan {ukmTampil.length} dari {daftarUkm.length} UKM
      </p>

      {ukmTampil.length === 0 ? (
        <p className="mt-6 text-sm text-slate-600">
          Tidak ada UKM yang cocok dengan pencarianmu.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ukmTampil.map((ukm) => (
            <div
              key={ukm.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                    {ukm.ikon}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      ukm.status === 'Dibuka'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    Pendaftaran {ukm.status}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  {ukm.nama}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                  {ukm.deskripsi}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">
                  {ukm.kategori} &middot; {ukm.anggota} anggota
                </span>
                <Link
                  href={`/ukm/${ukm.slug}`}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
