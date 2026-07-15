export type ProgramStatus = "Planned" | "In Progress" | "Completed";

export interface WorkProgram {
  id: string;
  title: string;
  description: string;
  category: "Pendidikan" | "UMKM & Ekonomi" | "Kesehatan & Lingkungan" | "Sosial & Budaya";
  status: ProgramStatus;
  progressPercent: number; // e.g. 0, 50, 100
  targetAudience: string;
  icon: string; // React Icon name identifier
}

export const workPrograms: WorkProgram[] = [
  {
    id: "prog-1",
    title: "Gerakan Peduli Lingkungan: Sosialisasi Pengelolaan Obat Kedaluwarsa Berbasis Prinsip 3R",
    description: "Sosialisasi pengelolaan obat kedaluwarsa berbasis prinsip 3R sebagai gerakan peduli lingkungan di Desa Walahar.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Ibu Rumah Tangga & Warga Desa Walahar",
    icon: "FaPills"
  },
  {
    id: "prog-2",
    title: "Optimalisasi Penerapan 3R dalam Pengelolaan Limbah Obat Rumah Tangga melalui Edukasi",
    description: "Edukasi dan optimalisasi penerapan prinsip 3R dalam mengelola limbah obat-obatan rumah tangga untuk mencegah pencemaran lingkungan.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Masyarakat Desa Walahar",
    icon: "FaBriefcaseMedical"
  },
  {
    id: "prog-3",
    title: "Psikoedukasi Gerakan Membawa Tumbler pada Siswa Sekolah Dasar",
    description: "Kegiatan psikoedukasi gerakan membawa tumbler guna memupuk karakter peduli lingkungan sejak dini pada siswa sekolah dasar kelas V.",
    category: "Pendidikan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Siswa Kelas V SDN Desa Walahar",
    icon: "FaTint"
  },
  {
    id: "prog-4",
    title: "Psikoedukasi Eco Enzyme untuk Pengelolaan Sampah Organik",
    description: "Edukasi dan pembuatan eco-enzyme dari sampah organik rumah tangga untuk meningkatkan kesadaran pengelolaan sampah.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Warga & Ibu Rumah Tangga Desa Walahar",
    icon: "FaRecycle"
  },
  {
    id: "prog-5",
    title: "Edukasi Gaya Hidup Berkelanjutan Pemilahan Sampah Melalui Media Ajar",
    description: "Sosialisasi pemilahan sampah organik dan anorganik dengan media ajar kreatif untuk menanamkan gaya hidup berkelanjutan di sekolah dasar.",
    category: "Pendidikan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Siswa Kelas III SDN Desa Walahar",
    icon: "FaSchool"
  },
  {
    id: "prog-6",
    title: "Peningkatan Kualitas Pengelolaan Sampah Plastik Melalui Donasi Bank Sampah",
    description: "Kampanye donasi sampah plastik dan pengembangan manajemen pengelolaan sampah melalui program donasi Bank Sampah di Desa Walahar.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Seluruh Warga Desa Walahar",
    icon: "FaTrashAlt"
  },
  {
    id: "prog-7",
    title: "Peningkatan Literasi Pengelolaan Sampah Warga Melalui WhatsApp Channel & QR Code",
    description: "Penyebaran edukasi dan literasi pengelolaan sampah berbasis digital melalui adopsi WhatsApp Channel dan akses QR Code.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Warga Desa Walahar",
    icon: "FaWhatsapp"
  },
  {
    id: "prog-8",
    title: "Penyusunan Administrasi Keuangan & Pendataan Nasabah Bank Sampah",
    description: "Pendataan nasabah dan penyusunan sistem administrasi keuangan yang transparan untuk mendukung pembentukan unit Bank Sampah desa.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Pengurus & Nasabah Bank Sampah Walahar",
    icon: "FaFileInvoiceDollar"
  },
  {
    id: "prog-9",
    title: "Psikoedukasi Pengelolaan Sampah Warga RW 03 Desa Walahar",
    description: "Psikoedukasi interaktif tentang pentingnya memilah sampah dan peduli lingkungan demi mewujudkan lingkungan RW 03 yang bersih dan sehat.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Warga RW 03 Desa Walahar",
    icon: "FaUsers"
  },
  {
    id: "prog-10",
    title: "Produksi Media Edukasi Digital Pengelolaan Sampah (WhatsApp & Instagram)",
    description: "Pembuatan konten publikasi kreatif seperti infografis dan poster digital untuk mensosialisasikan pentingnya pengelolaan sampah secara massal.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Warga Desa Walahar (Pengguna Media Sosial)",
    icon: "FaBullhorn"
  },
  {
    id: "prog-11",
    title: "Poster Kampanye Daur Ulang & Pengelolaan Sampah di Media Sosial",
    description: "Desain poster kampanye digital di media sosial untuk mengajak warga berpartisipasi aktif dalam memilah sampah di lingkungan rumah tangga.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Masyarakat Umum & Pengguna Sosmed",
    icon: "FaImage"
  },
  {
    id: "prog-12",
    title: "Pembangunan Website Portal Dokumentasi & Arsip Digital KKN",
    description: "Pembuatan portal website dinamis sebagai media dokumentasi digital, pemantauan program kerja, dan arsip publikasi KKN Desa Walahar.",
    category: "Sosial & Budaya",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Masyarakat Umum & Perangkat Desa Walahar",
    icon: "FaLaptopCode"
  },
  {
    id: "prog-13",
    title: "Psikoedukasi Karakter PHBS Sejak Dini Anak Pengajian Azzahra",
    description: "Edukasi Perilaku Hidup Bersih dan Sehat (PHBS) interaktif untuk membangun kebiasaan mencuci tangan, sikat gigi, dan kebersihan diri sejak dini.",
    category: "Pendidikan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Anak-anak Pengajian Azzahra Desa Walahar",
    icon: "FaHandsWash"
  },
  {
    id: "prog-14",
    title: "Analisis Eko-Efisiensi Sistem Pemilahan Sampah Botol Plastik",
    description: "Analisis kelayakan ekonomi dan nilai tambah dari sistem pemilahan botol plastik guna mendukung sistem manufaktur daur ulang yang berkelanjutan.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Unit Pengelola Daur Ulang Sampah Walahar",
    icon: "FaChartLine"
  },
  {
    id: "prog-15",
    title: "Sosialisasi Regulasi Hukum Pengelolaan Sampah & Kebijakan Desa",
    description: "Edukasi mengenai dasar hukum regulasi pengelolaan sampah dan pendampingan implementasi aturan/kebijakan desa bagi aparat dan masyarakat.",
    category: "Sosial & Budaya",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Perangkat Desa & Tokoh Masyarakat Walahar",
    icon: "FaGavel"
  },
  {
    id: "prog-16",
    title: "Edukasi Pembuatan Lilin Aromaterapi dari Minyak Jelantah",
    description: "Pelatihan keterampilan mengolah limbah minyak jelantah rumah tangga menjadi lilin aromaterapi yang berdaya guna dan memiliki nilai jual ekonomi.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Ibu Rumah Tangga & Karang Taruna Desa Walahar",
    icon: "FaLightbulb"
  },
  {
    id: "prog-17",
    title: "Rancang Bangun Mesin Pencacah Sayur & Buah untuk Eco-Enzyme",
    description: "Rancang bangun dan perakitan mesin mekanis pencacah sayur dan buah untuk mempercepat dan mengefisiensikan produksi massal cairan Eco-Enzyme.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Kelompok Tani & Pengolah Eco Enzyme Walahar",
    icon: "FaCogs"
  },
  {
    id: "prog-18",
    title: "Upcycling Bahan Bekas Menjadi Wastafel & Fasilitas Sanitasi 5S",
    description: "Upcycling tong bekas dan limbah plastik menjadi fasilitas wastafel cuci tangan umum dan sanitasi penunjang kesehatan warga berdasarkan konsep Circular Economy.",
    category: "Kesehatan & Lingkungan",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Fasilitas Umum & Warga Desa Walahar",
    icon: "FaTools"
  },
  {
    id: "prog-19",
    title: "Pelatihan Pembuatan Lilin Aromaterapi untuk Pemberdayaan SDM",
    description: "Pelatihan peningkatan keterampilan warga dalam pembuatan lilin aromaterapi guna memberdayakan potensi ekonomi lokal secara kreatif.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Pemuda Karang Taruna & Warga Desa Walahar",
    icon: "FaHandsHelping"
  },
  {
    id: "prog-20",
    title: "Pelatihan Pemasaran & Peningkatan Nilai Jual Lilin Aromaterapi",
    description: "Pembekalan materi manajemen pemasaran, penentuan harga, dan pengemasan kreatif untuk mendongkrak nilai jual lilin minyak jelantah di pasar.",
    category: "UMKM & Ekonomi",
    status: "Completed",
    progressPercent: 100,
    targetAudience: "Kelompok Usaha Bersama (KUB) Desa Walahar",
    icon: "FaChartBar"
  }
];
