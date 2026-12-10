// data/ukm.js
// Data contoh (fiktif) untuk keperluan tugas praktikum.
export const daftarKategori = ['Semua', 'Teknologi', 'Seni', 'Olahraga', 'Sosial'];

export const daftarUkm = [
  {
    slug: 'robotika',
    nama: 'UKM Robotika',
    kategori: 'Teknologi',
    ikon: '🤖',
    status: 'Dibuka',
    anggota: 42,
    deskripsi:
      'Wadah mahasiswa yang suka merakit robot, belajar mikrokontroler, dan mengikuti kontes robot tingkat nasional.',
    jadwal: 'Selasa & Kamis, 16.00 - 18.00 WIB',
    lokasi: 'Lab Elektronika, Gedung B Lantai 2',
    kegiatan: ['Workshop Arduino & ESP32', 'Persiapan kontes robot', 'Kelas dasar pemrograman embedded'],
  },
  {
    slug: 'pemrograman-kompetitif',
    nama: 'UKM Pemrograman Kompetitif',
    kategori: 'Teknologi',
    ikon: '💻',
    status: 'Dibuka',
    anggota: 35,
    deskripsi:
      'Latihan rutin algoritma dan struktur data untuk menghadapi lomba pemrograman seperti ICPC dan Gemastik.',
    jadwal: 'Rabu, 15.30 - 18.00 WIB',
    lokasi: 'Lab Komputer 3, Gedung A',
    kegiatan: ['Weekly contest', 'Pembahasan soal bersama', 'Pelatihan menuju lomba nasional'],
  },
  {
    slug: 'fotografi',
    nama: 'UKM Fotografi',
    kategori: 'Seni',
    ikon: '📷',
    status: 'Dibuka',
    anggota: 58,
    deskripsi:
      'Belajar teknik fotografi, editing, dan storytelling visual lewat kegiatan hunting foto dan pameran tahunan.',
    jadwal: 'Jumat, 15.00 - 17.00 WIB',
    lokasi: 'Sekretariat UKM, Gedung Kemahasiswaan',
    kegiatan: ['Hunting foto bulanan', 'Kelas editing Lightroom', 'Pameran foto tahunan'],
  },
  {
    slug: 'paduan-suara',
    nama: 'UKM Paduan Suara',
    kategori: 'Seni',
    ikon: '🎤',
    status: 'Ditutup',
    anggota: 64,
    deskripsi:
      'Latihan vokal dan harmonisasi untuk tampil di wisuda, acara kampus, dan festival paduan suara.',
    jadwal: 'Senin & Kamis, 17.00 - 19.00 WIB',
    lokasi: 'Aula Serbaguna Kampus',
    kegiatan: ['Latihan vokal rutin', 'Penampilan wisuda', 'Festival paduan suara antar kampus'],
  },
  {
    slug: 'basket',
    nama: 'UKM Basket',
    kategori: 'Olahraga',
    ikon: '🏀',
    status: 'Dibuka',
    anggota: 30,
    deskripsi:
      'Latihan fisik dan taktik bola basket, serta mewakili kampus pada kejuaraan antar perguruan tinggi.',
    jadwal: 'Selasa & Sabtu, 07.00 - 09.00 WIB',
    lokasi: 'Lapangan Basket Kampus',
    kegiatan: ['Latihan rutin', 'Sparring antar kampus', 'Turnamen internal'],
  },
  {
    slug: 'bakti-sosial',
    nama: 'UKM Bakti Sosial',
    kategori: 'Sosial',
    ikon: '🤝',
    status: 'Dibuka',
    anggota: 47,
    deskripsi:
      'Menjalankan kegiatan pengabdian masyarakat seperti mengajar anak, donor darah, dan penggalangan dana bencana.',
    jadwal: 'Minggu pertama setiap bulan',
    lokasi: 'Sekretariat UKM, Gedung Kemahasiswaan',
    kegiatan: ['Kelas belajar anak', 'Donor darah', 'Penggalangan dana bencana'],
  },
];
