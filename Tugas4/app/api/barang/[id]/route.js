import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang, KATEGORI_VALID } from '@/lib/stokStore';

function tidakDitemukan(id) {
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

function cariBarang(id) {
  const angka = Number(id);
  if (!Number.isInteger(angka)) return undefined;
  return getSemuaBarang().find((b) => b.id === angka);
}

// GET /api/barang/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const barang = cariBarang(id);
  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/barang/:id  (ubah sebagian field: nama, kategori, harga, stok)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = cariBarang(id);
  if (!barang) return tidakDitemukan(id);

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const galat = [];
  const perubahan = {};

  if (body?.nama !== undefined) {
    if (typeof body.nama !== 'string' || !body.nama.trim()) galat.push('Nama tidak boleh kosong.');
    else perubahan.nama = body.nama.trim();
  }
  if (body?.kategori !== undefined) {
    if (!KATEGORI_VALID.includes(body.kategori)) {
      galat.push(`Kategori harus salah satu dari: ${KATEGORI_VALID.join(', ')}.`);
    } else perubahan.kategori = body.kategori;
  }
  if (body?.harga !== undefined) {
    if (typeof body.harga !== 'number' || !Number.isFinite(body.harga) || body.harga <= 0) {
      galat.push('Harga harus berupa angka lebih dari 0.');
    } else perubahan.harga = body.harga;
  }
  if (body?.stok !== undefined) {
    if (!Number.isInteger(body.stok) || body.stok < 0) {
      galat.push('Stok harus berupa bilangan bulat 0 atau lebih.');
    } else perubahan.stok = body.stok;
  }

  if (galat.length === 0 && Object.keys(perubahan).length === 0) {
    galat.push('Tidak ada field yang diubah (nama, kategori, harga, atau stok).');
  }
  if (galat.length > 0) {
    return NextResponse.json({ pesan: 'Validasi gagal.', galat }, { status: 400 });
  }

  Object.assign(barang, perubahan);
  return NextResponse.json(
    { pesan: 'Data barang berhasil diperbarui.', data: barang },
    { status: 200 }
  );
}

// DELETE /api/barang/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const barang = cariBarang(id);
  if (!barang) return tidakDitemukan(id);

  setSemuaBarang(getSemuaBarang().filter((b) => b.id !== barang.id));
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
