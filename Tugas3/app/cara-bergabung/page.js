// app/cara-bergabung/page.js
import Link from 'next/link';

const langkah = [
  ['Pilih UKM', 'Buka Daftar UKM dan pilih kegiatan yang sesuai minatmu.'],
  ['Cek jadwal & status', 'Pastikan status pendaftaran "Dibuka" dan jadwalnya tidak bentrok dengan kuliah.'],
  ['Simpan minat', 'Tekan tombol minat di halaman detail UKM sebagai pengingat.'],
  ['Datang ke sekretariat', 'Bawa KTM aktif dan isi formulir pendaftaran di sekretariat UKM.'],
];

export default function CaraBergabungPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Cara Bergabung</h1>
        <p className="mt-2 text-slate-600">
          Ikuti empat langkah singkat berikut untuk menjadi anggota UKM.
        </p>
      </div>

      <ol className="space-y-3">
        {langkah.map(([judul, isi], i) => (
          <li
            key={judul}
            className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h2 className="font-semibold text-slate-900">{judul}</h2>
              <p className="mt-0.5 text-sm text-slate-600">{isi}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Mulai Cari UKM
      </Link>
    </div>
  );
}
