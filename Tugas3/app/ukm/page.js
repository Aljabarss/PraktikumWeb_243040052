// app/ukm/page.js
import { daftarUkm, daftarKategori } from '@/data/ukm';
import FilterUkm from '@/components/FilterUkm';

export default function DaftarUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Daftar UKM</h1>
      <p className="mt-1 text-sm text-slate-600">
        Cari UKM berdasarkan nama atau kategori, lalu buka detailnya.
      </p>
      <FilterUkm daftarUkm={daftarUkm} daftarKategori={daftarKategori} />
    </div>
  );
}
