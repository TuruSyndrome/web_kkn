export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string; // URL path
  category: "Pendidikan" | "UMKM" | "Lingkungan" | "Seremonial";
  date: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Upacara Penerimaan Mahasiswa KKN",
    description: "Sambutan hangat dari Kepala Desa Walahar beserta jajaran perangkat desa dalam menyambut tim KKN.",
    image: "/images/galeri/penerimaan_kkn.jpg",
    category: "Seremonial",
    date: "2026-07-01"
  },
  {
    id: "gal-2",
    title: "Kegiatan Belajar Mengajar Eco-Learning di SD",
    description: "Keceriaan siswa-siswi SD Desa Walahar saat belajar pemilahan sampah organik & anorganik bersama mahasiswa.",
    image: "/images/galeri/pendidikan_sd.jpg",
    category: "Pendidikan",
    date: "2026-07-04"
  },
  {
    id: "gal-3",
    title: "Pendampingan Digitalisasi UMKM Pepes Walahar",
    description: "Pendampingan foto produk digital, branding, dan pemasaran online kuliner khas Pepes Walahar.",
    image: "/images/galeri/umkm_pepes.jpg",
    category: "UMKM",
    date: "2026-07-06"
  },
  {
    id: "gal-4",
    title: "Workshop Lilin Aromaterapi dari Minyak Jelantah",
    description: "Pelatihan pemberdayaan ibu-ibu desa mengolah minyak goreng bekas menjadi lilin aromaterapi bernilai jual.",
    image: "/images/galeri/lilin_aromaterapi.jpg",
    category: "UMKM",
    date: "2026-07-08"
  },
  {
    id: "gal-5",
    title: "Aksi Bersih Lingkungan Bendungan Walahar",
    description: "Aksi gotong royong mahasiswa KKN dan Karang Taruna memilah sampah di sepanjang bantaran Bendungan Walahar.",
    image: "/images/galeri/bersih_bendungan.jpg",
    category: "Lingkungan",
    date: "2026-07-11"
  },
  {
    id: "gal-6",
    title: "Sosialisasi Bank Sampah Digital & Registrasi QR Code",
    description: "Penyuluhan dan pendaftaran nasabah Bank Sampah Walahar berbasis aplikasi digital dan akses QR Code.",
    image: "/images/galeri/bank_sampah_digital.jpg",
    category: "Lingkungan",
    date: "2026-07-14"
  },
  {
    id: "gal-7",
    title: "Foto Bersama Seluruh Mahasiswa KKN Walahar",
    description: "Dokumentasi kebersamaan 24 mahasiswa KKN UBP Karawang dalam mengabdi di Desa Walahar.",
    image: "/images/grup_kkn.png",
    category: "Seremonial",
    date: "2026-07-15"
  },
  {
    id: "gal-8",
    title: "Tim Pengabdian Mahasiswa UBP Karawang",
    description: "Potret tim KKN UBP Karawang yang diterjunkan langsung membawa inovasi dan pengabdian.",
    image: "/images/group-members.jpg",
    category: "Seremonial",
    date: "2026-07-16"
  }
];
