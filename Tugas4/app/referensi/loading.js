export default function LoadingReferensi() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Sedang mengambil data produk dari API publik...
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-48 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
