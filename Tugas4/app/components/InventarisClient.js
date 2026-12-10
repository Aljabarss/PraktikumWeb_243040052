'use client';

import { useEffect, useState } from 'react';

const KATEGORI_FORM = ['Makanan', 'Minuman', 'Kerajinan', 'Lainnya'];
const KATEGORI_FILTER = ['Semua', ...KATEGORI_FORM];
const BATAS_STOK_MENIPIS = 5;

const rupiah = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;

export default function InventarisClient() {
  const [daftar, setDaftar] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  // Form tambah barang
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Makanan');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');

  // Mode edit baris (PATCH)
  const [editId, setEditId] = useState(null);
  const [editHarga, setEditHarga] = useState('');
  const [editStok, setEditStok] = useState('');

  async function muat(kata = cari, kat = filterKategori) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const res = await fetch(`/api/barang?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar barang.');
      const json = await res.json();
      setDaftar(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/barang');
        if (!res.ok) throw new Error('Gagal memuat daftar barang.');
        const json = await res.json();
        setDaftar(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  // Membaca respon API; bila gagal, tampilkan pesan + rincian galat validasi
  async function tampilkanHasil(res, pesanDefault) {
    const json = await res.json();
    if (!res.ok) {
      const rincian = json.galat ? ` ${json.galat.join(' ')}` : '';
      setPesanSukses('');
      setPesanError(`${json.pesan || pesanDefault}${rincian}`);
      return false;
    }
    setPesanError('');
    setPesanSukses(json.pesan || 'Berhasil.');
    return true;
  }

  async function handleTambah(e) {
    e.preventDefault();
    const res = await fetch('/api/barang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama,
        kategori,
        harga: Number(harga),
        stok: stok === '' ? 0 : Number(stok),
      }),
    });
    if (await tampilkanHasil(res, 'Gagal menambahkan barang.')) {
      setNama('');
      setHarga('');
      setStok('');
      muat();
    }
  }

  function mulaiEdit(barang) {
    setEditId(barang.id);
    setEditHarga(String(barang.harga));
    setEditStok(String(barang.stok));
  }

  async function simpanEdit(id) {
    const res = await fetch(`/api/barang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ harga: Number(editHarga), stok: Number(editStok) }),
    });
    if (await tampilkanHasil(res, 'Gagal memperbarui barang.')) {
      setEditId(null);
      muat();
    }
  }

  async function handleHapus(barang) {
    if (!window.confirm(`Hapus "${barang.nama}" dari inventaris?`)) return;
    const res = await fetch(`/api/barang/${barang.id}`, { method: 'DELETE' });
    if (await tampilkanHasil(res, 'Gagal menghapus barang.')) muat();
  }

  const totalNilai = daftar.reduce((jml, b) => jml + b.harga * b.stok, 0);
  const stokMenipis = daftar.filter((b) => b.stok <= BATAS_STOK_MENIPIS).length;

  const kotakRingkasan = [
    { label: 'JENIS BARANG', nilai: daftar.length },
    { label: 'NILAI STOK', nilai: rupiah(totalNilai) },
    { label: 'STOK MENIPIS', nilai: stokMenipis },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventaris StokUKM</h1>
          <p className="text-sm text-slate-600">
            Kelola barang dagangan melalui Route Handler /api/barang.
          </p>
        </div>
        <div className="flex gap-3">
          {kotakRingkasan.map((k) => (
            <div key={k.label} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
              <div className="text-lg font-bold text-slate-900">{k.nilai}</div>
              <div className="text-[11px] font-semibold text-slate-500">{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form tambah (POST) */}
      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Tambah Barang Baru (POST /api/barang)</h2>
        <div className="grid gap-3 md:grid-cols-5">
          <input
            type="text"
            placeholder="Nama barang"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm md:col-span-2"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            {KATEGORI_FORM.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
          + Simpan Barang
        </button>
      </form>

      {/* Pencarian & filter (GET dengan query) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama barang, misalnya kopi atau tas..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && muat(cari, filterKategori)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muat(cari, filterKategori)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muat(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>
      )}
      {pesanSukses && (
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">{pesanSukses}</p>
      )}

      {/* Daftar barang */}
      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/barang...</p>
      ) : daftar.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada barang yang cocok.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Barang</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Harga</th>
                <th className="px-4 py-3">Stok</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((b) => {
                const sedangEdit = editId === b.id;
                return (
                  <tr key={b.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-semibold text-slate-900">{b.nama}</td>
                    <td className="px-4 py-3 text-slate-600">{b.kategori}</td>
                    <td className="px-4 py-3">
                      {sedangEdit ? (
                        <input
                          type="number"
                          value={editHarga}
                          onChange={(e) => setEditHarga(e.target.value)}
                          className="w-28 rounded border border-slate-300 px-2 py-1"
                        />
                      ) : (
                        rupiah(b.harga)
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {sedangEdit ? (
                        <input
                          type="number"
                          value={editStok}
                          onChange={(e) => setEditStok(e.target.value)}
                          className="w-20 rounded border border-slate-300 px-2 py-1"
                        />
                      ) : (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            b.stok <= BATAS_STOK_MENIPIS ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {b.stok}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {sedangEdit ? (
                          <>
                            <button onClick={() => simpanEdit(b.id)} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
                              Simpan (PATCH)
                            </button>
                            <button onClick={() => setEditId(null)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700">
                              Batal
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => mulaiEdit(b)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                              Edit
                            </button>
                            <button onClick={() => handleHapus(b)} className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100">
                              Hapus (DELETE)
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
