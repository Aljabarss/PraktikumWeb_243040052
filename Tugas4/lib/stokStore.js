// Penyimpanan data barang di memori server.
// Memakai globalThis agar data tidak ter-reset saat Hot Reload.
const dataAwal = [
  { id: 1, nama: 'Keripik Pisang Coklat', kategori: 'Makanan', harga: 15000, stok: 40 },
  { id: 2, nama: 'Kopi Bubuk Robusta 250g', kategori: 'Minuman', harga: 35000, stok: 25 },
  { id: 3, nama: 'Tas Anyaman Pandan', kategori: 'Kerajinan', harga: 85000, stok: 4 },
];

if (!globalThis.daftarBarangStore) {
  globalThis.daftarBarangStore = dataAwal.map((b) => ({ ...b }));
}

export const KATEGORI_VALID = ['Makanan', 'Minuman', 'Kerajinan', 'Lainnya'];

export function getSemuaBarang() {
  return globalThis.daftarBarangStore;
}

export function setSemuaBarang(daftarBaru) {
  globalThis.daftarBarangStore = daftarBaru;
}
