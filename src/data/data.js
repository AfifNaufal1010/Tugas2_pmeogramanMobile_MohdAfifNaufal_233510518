// ─────────────────────────────────────────────────────────────────────────────
// DATA STATIS – Sistem Jadwal Kuliah
// Mahasiswa : Mohd Afif Naufal
// NPM       : 233510518
// Kelas     : 6B / Teknik Informatika – Universitas Islam Riau
// ─────────────────────────────────────────────────────────────────────────────

// A. DATA MATA KULIAH ─────────────────────────────────────────────────────────
export const mataKuliah = [
  {
    id: '1',
    kode: 'STI2546140',
    nama: 'Big Data',
    sks: 3,
    kelas: '6D',
    dosen: 'Mulyanto S.T., M.Cs., Ph.D',
    icon: '🗄️',
    status: 'Aktif',
  },
  {
    id: '2',
    kode: 'STI2546142',
    nama: 'Pemrograman Mobile',
    sks: 3,
    kelas: '6C',
    dosen: 'Panji Rachmat Setiawan S.Kom., MMSI',
    icon: '📱',
    status: 'Aktif',
  },
  {
    id: '3',
    kode: 'STI2546141',
    nama: 'Pembelajaran Mesin',
    sks: 3,
    kelas: '6C',
    dosen: 'Anggi Hanafiah S.Kom., M.Kom',
    icon: '🤖',
    status: 'Aktif',
  },
  {
    id: '4',
    kode: 'STI2545250',
    nama: 'Pemrosesan Bahasa Alami',
    sks: 3,
    kelas: '6B',
    dosen: 'Prof. Dr. Arbi Haza Nasution B.IT.(Hons), M.IT',
    icon: '🧠',
    status: 'Aktif',
  },
  {
    id: '5',
    kode: 'STI2546143',
    nama: 'Switching Routing dan Jaringan Nirkabel',
    sks: 3,
    kelas: '6C',
    dosen: 'Yudhi Arta ST., M.Kom',
    icon: '🔀',
    status: 'Aktif',
  },
  {
    id: '6',
    kode: 'STI2546144',
    nama: 'Implementasi dan Pengujian Perangkat Lunak',
    sks: 3,
    kelas: '6F',
    dosen: 'Panji Rachmat Setiawan S.Kom., MMSI',
    icon: '🧪',
    status: 'Aktif',
  },
  {
    id: '7',
    kode: 'STI2540165',
    nama: 'Kerja Praktek',
    sks: 2,
    kelas: '6A',
    dosen: 'Team Teaching',
    icon: '💼',
    status: 'Aktif',
  },
];

// B. DATA JADWAL PER HARI (untuk SectionList) ─────────────────────────────────
export const jadwalPerHari = [
  {
    hari: 'Senin',
    data: [
      {
        id: 'j1',
        nama: 'Big Data',
        kode: 'STI2546140',
        kelas: '6D',
        jam: '08.45 – 10.25',
        ruangan: 'Gedung Teknik C, Ruang 3C 2.08',
        icon: '🗄️',
      },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      {
        id: 'j2',
        nama: 'Pemrograman Mobile',
        kode: 'STI2546142',
        kelas: '6C',
        jam: '10.30 – 12.10',
        ruangan: 'Gedung Teknik C, Ruang 3C 2.07',
        icon: '📱',
      },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      {
        id: 'j3',
        nama: 'Switching Routing dan Jaringan Nirkabel',
        kode: 'STI2546143',
        kelas: '6C',
        jam: '08.45 – 10.25',
        ruangan: 'Gedung Teknik C, Ruang 3C 2.08',
        icon: '🔀',
      },
      {
        id: 'j4',
        nama: 'Pemrosesan Bahasa Alami',
        kode: 'STI2545250',
        kelas: '6B',
        jam: '10.30 – 12.10',
        ruangan: 'Gedung Teknik C, Ruang 3C 1.03',
        icon: '🧠',
      },
      {
        id: 'j5',
        nama: 'Implementasi dan Pengujian Perangkat Lunak',
        kode: 'STI2546144',
        kelas: '6F',
        jam: '13.00 – 15.30',
        ruangan: 'Gedung Teknik C, Ruang 3C 2.07',
        icon: '🧪',
      },
    ],
  },
  {
    hari: 'Kamis',
    data: [
      {
        id: 'j6',
        nama: 'LIBUR / TIDAK ADA KULIAH',
        kode: '-',
        kelas: '-',
        jam: '-',
        ruangan: '-',
        icon: '🌴',
      },
    ],
  },
  {
    hari: 'Jumat',
    data: [
      {
        id: 'j7',
        nama: 'Pembelajaran Mesin',
        kode: 'STI2546141',
        kelas: '6C',
        jam: '13.30 – 15.10',
        ruangan: 'Gedung Teknik C, Ruang 3C 1.04',
        icon: '🤖',
      },
    ],
  },
];

// C. DATA PERTEMUAN (untuk FlatList – minimal 10 item) ────────────────────────
export const daftarPertemuan = [
  // Pemrograman Mobile
  { id: 'p1',  matkul: 'Pemrograman Mobile',                      pertemuan: 1,  topik: 'Pengenalan React Native & Expo',                   tanggal: '18 Feb 2025' },
  { id: 'p2',  matkul: 'Pemrograman Mobile',                      pertemuan: 2,  topik: 'Komponen Dasar & Styling',                         tanggal: '25 Feb 2025' },
  { id: 'p3',  matkul: 'Pemrograman Mobile',                      pertemuan: 3,  topik: 'Navigasi & React Navigation',                      tanggal: '04 Mar 2025' },
  { id: 'p4',  matkul: 'Pemrograman Mobile',                      pertemuan: 4,  topik: 'Data Storage & AsyncStorage',                      tanggal: '11 Mar 2025' },
  { id: 'p5',  matkul: 'Pemrograman Mobile',                      pertemuan: 5,  topik: 'Networking & REST API',                            tanggal: '18 Mar 2025' },
  // Pembelajaran Mesin
  { id: 'p6',  matkul: 'Pembelajaran Mesin',                      pertemuan: 1,  topik: 'Pengantar Machine Learning',                       tanggal: '21 Feb 2025' },
  { id: 'p7',  matkul: 'Pembelajaran Mesin',                      pertemuan: 2,  topik: 'Regresi Linier & Logistik',                        tanggal: '28 Feb 2025' },
  { id: 'p8',  matkul: 'Pembelajaran Mesin',                      pertemuan: 3,  topik: 'Decision Tree & Random Forest',                    tanggal: '07 Mar 2025' },
  // Pemrosesan Bahasa Alami
  { id: 'p9',  matkul: 'Pemrosesan Bahasa Alami',                 pertemuan: 1,  topik: 'Tokenisasi & Stemming',                            tanggal: '19 Feb 2025' },
  { id: 'p10', matkul: 'Pemrosesan Bahasa Alami',                 pertemuan: 2,  topik: 'Analisis Sentimen',                                tanggal: '26 Feb 2025' },
  { id: 'p11', matkul: 'Pemrosesan Bahasa Alami',                 pertemuan: 3,  topik: 'Klasifikasi Teks & Naive Bayes',                   tanggal: '05 Mar 2025' },
  // Switching Routing
  { id: 'p12', matkul: 'Switching Routing dan Jaringan Nirkabel', pertemuan: 1,  topik: 'Dasar Routing & IP Addressing',                    tanggal: '19 Feb 2025' },
  { id: 'p13', matkul: 'Switching Routing dan Jaringan Nirkabel', pertemuan: 2,  topik: 'VLAN & Trunking',                                  tanggal: '26 Feb 2025' },
  // Implementasi PL
  { id: 'p14', matkul: 'Implementasi dan Pengujian Perangkat Lunak', pertemuan: 1, topik: 'Siklus Hidup Pengembangan Perangkat Lunak',      tanggal: '19 Feb 2025' },
  { id: 'p15', matkul: 'Implementasi dan Pengujian Perangkat Lunak', pertemuan: 2, topik: 'Unit Testing & Black Box Testing',               tanggal: '26 Feb 2025' },
  // Big Data
  { id: 'p16', matkul: 'Big Data',                                pertemuan: 1,  topik: 'Pengenalan Big Data & Hadoop',                     tanggal: '17 Feb 2025' },
  { id: 'p17', matkul: 'Big Data',                                pertemuan: 2,  topik: 'MapReduce & Apache Spark',                         tanggal: '24 Feb 2025' },
];

// D. DATA MAHASISWA ────────────────────────────────────────────────────────────
export const mahasiswa = {
  nama: 'Mohd Afif Naufal',
  npm: '233510518',
  kelas: '6B',
  prodi: 'Teknik Informatika',
  universitas: 'Universitas Islam Riau',
  semester: '6',
  totalSks: mataKuliah.reduce((s, m) => s + m.sks, 0),
};
