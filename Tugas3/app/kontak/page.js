// app/kontak/page.js
export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak</h1>
        <p className="mt-2 text-slate-600">
          Punya pertanyaan seputar UKM? Hubungi bagian kemahasiswaan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 16.00 WIB</li>
            <li>Sabtu, Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Hubungi Kami</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Email: kemahasiswaan@kampus.example</li>
            <li>Lokasi: Gedung Kemahasiswaan, Lantai 1</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
