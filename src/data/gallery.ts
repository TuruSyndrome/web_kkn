export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string; // URL path
  category: "Pendidikan" | "UMKM" | "Lingkungan" | "Kesehatan" | "Seremonial";
  date: string;
}

export const galleryItems: GalleryItem[] = [
  // Seremonial & Umum
  {
    id: "gal-1",
    title: "Peresmian & Penyambutan Mahasiswa KKN oleh Kades Walahar",
    description: "Sambutan hangat dan peresmian penerimaan mahasiswa KKN UBP Karawang oleh Kepala Desa Walahar beserta jajaran perangkat desa.",
    image: "/images/galeri/PERESMIAN_OLEH_KADES_WALAHAR.webp",
    category: "Seremonial",
    date: "2026-07-01"
  },
  {
    id: "gal-2",
    title: "Foto Bersama Peresmian KKN Walahar",
    description: "Dokumentasi kebersamaan jajaran Pemdes Walahar dan mahasiswa KKN UBP Karawang dalam pembukaan program pengabdian.",
    image: "/images/galeri/PERESMIAN_MAHASISWA_OLEH_KADES_WALAHAR.webp",
    category: "Seremonial",
    date: "2026-07-01"
  },
  {
    id: "gal-3",
    title: "Sesi Dialog & Pembekalan Bersama Kepala Desa Walahar",
    description: "Penyampaian arahan dan pemetaan kebutuhan desa oleh Perangkat Desa Walahar kepada tim KKN.",
    image: "/images/galeri/PERESMIAN_OLEH_KADES_WALAHAR1.webp",
    category: "Seremonial",
    date: "2026-07-01"
  },

  // Pendidikan
  {
    id: "gal-4",
    title: "Kegiatan Belajar Interaktif di Sekolah Dasar Desa Walahar",
    description: "Proses belajar mengajar kreatif mahasiswa KKN bersama siswa-siswi SD di Desa Walahar.",
    image: "/images/galeri/SEKOLAH_DASAR.webp",
    category: "Pendidikan",
    date: "2026-07-04"
  },
  {
    id: "gal-5",
    title: "Edukasi Pemilahan Sampah & Karakter Lingkungan di SD",
    description: "Sosialisasi pentingnya gaya hidup bersih dan pemilahan sampah sejak dini bagi siswa sekolah dasar.",
    image: "/images/galeri/SEKOLAH_DASAR1.webp",
    category: "Pendidikan",
    date: "2026-07-04"
  },
  {
    id: "gal-6",
    title: "Pendampingan Belajar Siswa-Siswi SD Desa Walahar",
    description: "Kegiatan pendampingan literasi dan numerasi dasar untuk meningkatkan semangat belajar siswa.",
    image: "/images/galeri/SEKOLAH_DASAR2.webp",
    category: "Pendidikan",
    date: "2026-07-05"
  },
  {
    id: "gal-7",
    title: "Praktik Belajar Mengajar & Media Ajar Kreatif di Kelas",
    description: "Penggunaan media ajar bergambar dan interaktif untuk memudahkan pemahaman materi siswa SD.",
    image: "/images/galeri/SEKLAH_DASAR3.webp",
    category: "Pendidikan",
    date: "2026-07-05"
  },

  // Kesehatan
  {
    id: "gal-8",
    title: "Pelayanan Kesehatan & Pendataan Posyandu Desa Walahar",
    description: "Pendampingan posyandu balita dan lansia dalam mendukung pemeriksaan kesehatan rutin warga.",
    image: "/images/galeri/POSYANDU.webp",
    category: "Kesehatan",
    date: "2026-07-07"
  },
  {
    id: "gal-9",
    title: "Pemeriksaan Tumbuh Tumbuh Balita di Posyandu",
    description: "Penimbangan balita dan pemberian makanan tambahan sehat bagi anak-anak di Desa Walahar.",
    image: "/images/galeri/POSYANDU1.webp",
    category: "Kesehatan",
    date: "2026-07-07"
  },
  {
    id: "gal-10",
    title: "Edukasi Perilaku Hidup Bersih & Sehat (PHBS)",
    description: "Sosialisasi budaya mencuci tangan dan menjaga kebersihan diri untuk keluarga sehat.",
    image: "/images/galeri/POSYANDU2.webp",
    category: "Kesehatan",
    date: "2026-07-08"
  },
  {
    id: "gal-11",
    title: "Dokumentasi Kegiatan Pelayanan Posyandu Walahar",
    description: "Kerjasama mahasiswa KKN bersama ibu-ibu kader posyandu Desa Walahar.",
    image: "/images/galeri/POSYANDU3.webp",
    category: "Kesehatan",
    date: "2026-07-08"
  },
  {
    id: "gal-12",
    title: "Sosialisasi Kesehatan Ibu & Anak di Posyandu",
    description: "Diskusi dan penyuluhan gizi seimbang untuk pencegahan stunting pada balita.",
    image: "/images/galeri/POSYANDU4.webp",
    category: "Kesehatan",
    date: "2026-07-09"
  },
  {
    id: "gal-13",
    title: "Pemberian Makanan Tambahan Sehat Posyandu",
    description: "Penyaluran asupan nutrisi dan vitamin tambahan untuk balita dan ibu hamil.",
    image: "/images/galeri/POSYANDU5.webp",
    category: "Kesehatan",
    date: "2026-07-09"
  },
  {
    id: "gal-14",
    title: "Kegiatan Senam Sehat Bersama Warga Desa",
    description: "Semangat olahraga dan senam pagi bersama masyarakat untuk menjaga kebugaran fisik.",
    image: "/images/galeri/SENAM_PAGI.webp",
    category: "Kesehatan",
    date: "2026-07-10"
  },
  {
    id: "gal-15",
    title: "Keseruan Senam Sehat Mahasiswa KKN & Warga",
    description: "Kegiatan kebugaran jasmani mingguan bersama pemuda dan warga Desa Walahar.",
    image: "/images/galeri/SENAM1.webp",
    category: "Kesehatan",
    date: "2026-07-10"
  },

  // Lingkungan
  {
    id: "gal-16",
    title: "Pelatihan & Pembuatan Larutan Eco-Enzyme Organik",
    description: "Pelatihan pengolahan sampah sisa buah dan sayuran menjadi cairan multipurpose Eco-Enzyme.",
    image: "/images/galeri/ECOENZYM.webp",
    category: "Lingkungan",
    date: "2026-07-12"
  },
  {
    id: "gal-17",
    title: "Sosialisasi Pengelolaan Limbah Obat Berbasis 3R",
    description: "Edukasi cara aman memilah dan membuang obat kedaluwarsa rumah tangga.",
    image: "/images/galeri/SOSIALISASI_3R.webp",
    category: "Lingkungan",
    date: "2026-07-13"
  },
  {
    id: "gal-18",
    title: "Pengembangan & Edukasi Tempat Pengolahan Sampah (TPS)",
    description: "Peninjauan dan edukasi pengelolaan sampah terpadu di area TPS Desa Walahar.",
    image: "/images/galeri/TPS.webp",
    category: "Lingkungan",
    date: "2026-07-14"
  },
  {
    id: "gal-19",
    title: "Aksi Jumat Bersih Lingkungan Desa Walahar",
    description: "Gotong royong pembersihan saluran air dan area fasilitas umum desa.",
    image: "/images/galeri/JUMAT_BERSIH.webp",
    category: "Lingkungan",
    date: "2026-07-15"
  },
  {
    id: "gal-20",
    title: "Kerja Bakti Jumat Bersih Bersama Pemuda Desa",
    description: "Aksi bersih-bersih lingkungan jalan desa dan fasilitas publik Desa Walahar.",
    image: "/images/galeri/JUMAT_BERSIH1.webp",
    category: "Lingkungan",
    date: "2026-07-15"
  },
  {
    id: "gal-21",
    title: "Pembersihan Area Lingkungan Warga Walahar",
    description: "Partisipasi aktif mahasiswa KKN dalam memilah sampah lingkungan rumah warga.",
    image: "/images/galeri/JUMAT_BERSIH2.webp",
    category: "Lingkungan",
    date: "2026-07-15"
  },
  {
    id: "gal-22",
    title: "Aksi Minggu Bersih Lingkungan RW Desa Walahar",
    description: "Kerja bakti pembersihan sampah plastik dan dedaunan di lingkungan pemukiman.",
    image: "/images/galeri/MINGGU_BERSIH.webp",
    category: "Lingkungan",
    date: "2026-07-17"
  },
  {
    id: "gal-23",
    title: "Gotong Royong Minggu Bersih Bersama Karang Taruna",
    description: "Kerjasama mahasiswa KKN dan Karang Taruna dalam menjaga kelestarian desa.",
    image: "/images/galeri/MINGGU_BERSIH1.webp",
    category: "Lingkungan",
    date: "2026-07-17"
  },
  {
    id: "gal-24",
    title: "Pembersihan Sampah Organik & Anorganik Lingkungan",
    description: "Edukasi langsung cara pengelompokan sampah saat aksi kebersihan lingkungan.",
    image: "/images/galeri/MINGGU_BERSIH3.webp",
    category: "Lingkungan",
    date: "2026-07-17"
  },

  // UMKM & Kegiatan Sosial
  {
    id: "gal-25",
    title: "Observasi Pemanfaatan Hasil Potensi Lokal Desa",
    description: "Kunjungan dan analisis komoditas lokal desa untuk pengembangan ekonomi kreatif.",
    image: "/images/galeri/OBSERVASI_PEMANFAATAN_ECDNGDONDOK.webp",
    category: "UMKM",
    date: "2026-07-19"
  },
  {
    id: "gal-26",
    title: "Pendampingan Usaha Potensi Lokal Walahar",
    description: "Diskusi bersama pelaku usaha lokal mengenai pengemasan dan strategi penjualan.",
    image: "/images/galeri/OBSERVASI_PEMANFAATAN_ECDNGDONDOK1.webp",
    category: "UMKM",
    date: "2026-07-19"
  },
  {
    id: "gal-27",
    title: "Kegiatan Jumat Berkah Pembagian Paket Makanan",
    description: "Aksi kepedulian sosial pembagian santapan Jumat Berkah untuk warga masyarakat.",
    image: "/images/galeri/jumart_berkah.webp",
    category: "UMKM",
    date: "2026-07-20"
  },
  {
    id: "gal-28",
    title: "Penyaluran Program Jumat Berkah Desa Walahar",
    description: "Silaturahmi dan penyerahan paket berbagi berkah bagi lansia dan warga desa.",
    image: "/images/galeri/jumart_berkah1.webp",
    category: "UMKM",
    date: "2026-07-20"
  }
];
