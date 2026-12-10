// app/tentang/page.js
export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang UKMKu</h1>
        <p className="mt-2 text-slate-600">
          UKMKu adalah direktori sederhana yang membantu mahasiswa baru maupun
          lama menemukan Unit Kegiatan Mahasiswa sesuai minat, mulai dari
          teknologi, seni, olahraga, hingga kegiatan sosial.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['🔎', 'Mudah Dicari', 'Filter UKM berdasarkan kategori atau cari lewat nama.'],
          ['🗓️', 'Info Lengkap', 'Jadwal, lokasi, dan kegiatan tiap UKM ada di satu tempat.'],
          ['⚡', 'Dibangun dengan Next.js 16', 'Memakai App Router, Server Component, dan Client Component.'],
        ].map(([ikon, judul, isi]) => (
          <div key={judul} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-2xl">{ikon}</div>
            <h2 className="mt-3 font-semibold text-slate-900">{judul}</h2>
            <p className="mt-1 text-sm text-slate-600">{isi}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Catatan: seluruh data UKM pada aplikasi ini adalah data contoh untuk
        keperluan tugas praktikum.
      </p>
    </div>
  );
}
