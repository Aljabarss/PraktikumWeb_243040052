import { NextResponse } from "next/server";
import { getSemuaBarang, KATEGORI_VALID } from "@/lib/stokStore";

// GET /api/barang, /api/barang?cari=kopi, atau /api/barang?kategori=Makanan
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();

  let hasil = getSemuaBarang();

  if (kataKunci) {
    hasil = hasil.filter((b) => b.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter(
      (b) => b.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 }
  );
}

// POST /api/barang untuk menambah barang baru
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  const nama = typeof body?.nama === "string" ? body.nama.trim() : "";
  const kategori =
    typeof body?.kategori === "string" ? body.kategori.trim() : "Lainnya";
  const harga = Number(body?.harga);
  const stok = body?.stok === undefined ? 0 : Number(body.stok);

  const galat = [];
  if (!nama) galat.push("Nama barang wajib diisi.");
  if (!KATEGORI_VALID.includes(kategori)) {
    galat.push(`Kategori harus salah satu dari: ${KATEGORI_VALID.join(", ")}.`);
  }
  if (!Number.isFinite(harga) || harga <= 0)
    galat.push("Harga harus berupa angka lebih dari 0.");
  if (!Number.isInteger(stok) || stok < 0)
    galat.push("Stok harus berupa bilangan bulat 0 atau lebih.");

  if (galat.length > 0) {
    return NextResponse.json(
      { pesan: "Validasi gagal.", galat },
      { status: 400 }
    );
  }

  const daftar = getSemuaBarang();
  const idBaru =
    daftar.length > 0 ? Math.max(...daftar.map((b) => b.id)) + 1 : 1;
  const barangBaru = { id: idBaru, nama, kategori, harga, stok };
  daftar.push(barangBaru);

  return NextResponse.json(
    { pesan: "Barang berhasil ditambahkan.", data: barangBaru },
    { status: 201 }
  );
}
