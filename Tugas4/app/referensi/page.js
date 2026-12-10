import Link from 'next/link';

// Server Component: mengambil data dari API publik gratis (DummyJSON Products)
export default async function HalamanReferensi() {
  const res = await fetch(
    'https://dummyjson.com/products?limit=9&select=title,category,price,rating,stock,thumbnail',
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON Products.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Referensi Produk Pasar (API Publik)</h1>
          <p className="text-sm text-slate-600">
            Data diambil di Server Component dari dummyjson.com/products sebagai pembanding harga
            dan rating produk.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold underline text-slate-800">
          Kembali ke Inventaris
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {daftarProduk.map((p) => (
          <article key={p.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.thumbnail} alt={p.title} className="mx-auto h-28 w-28 object-contain" />
            <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className="uppercase">{p.category}</span>
              <span>Rating: {p.rating}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-slate-900">{p.title}</h2>
            <p className="mt-1 text-sm text-slate-700">
              ${p.price} &middot; Stok pasar: {p.stock}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
