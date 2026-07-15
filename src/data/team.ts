export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  university: string;
  avatar: string; // URL path to image
  quote: string;
  instagram?: string;
  linkedin?: string;
}

export const teamMembers: TeamMember[] = [
  // Inti / BPH
  {
    id: "1",
    name: "Luthfi Rafananda Naufal",
    role: "Ketua",
    division: "Inti",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Luthfi Rafananda Naufal.png",
    quote: "Memimpin dengan dedikasi, mengabdi dengan aksi nyata untuk kemajuan Desa Walahar.",
    instagram: "https://instagram.com"
  },
  {
    id: "2",
    name: "Arrizal Sifaunafi",
    role: "Wakil Ketua",
    division: "Inti",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Arrizal Sifaunafi.png",
    quote: "Sinergi dan kolaborasi adalah kunci utama kesuksesan program kerja KKN Walahar.",
    instagram: "https://instagram.com"
  },

  // Sekretariat
  {
    id: "3",
    name: "Sintia Selpiana",
    role: "Sekretaris 1",
    division: "Sekretariat",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Sintia Selpiana.png",
    quote: "Kerapihan administrasi adalah fondasi keberlanjutan program kerja kelompok.",
    instagram: "https://instagram.com"
  },
  {
    id: "4",
    name: "Sabhila Zulzalina Ramdhania",
    role: "Sekretaris 2",
    division: "Sekretariat",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Sabhila Zulzalina R.png",
    quote: "Menata data dan komunikasi agar setiap langkah pengabdian terdokumentasi dengan baik.",
    instagram: "https://instagram.com"
  },

  // Bendahara
  {
    id: "5",
    name: "Cintya Luthfitasari",
    role: "Bendahara 1",
    division: "Bendahara",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Cintya Luthfitasari.png",
    quote: "Transparansi dan akuntabilitas keuangan demi kelancaran program KKN.",
    instagram: "https://instagram.com"
  },
  {
    id: "6",
    name: "Imanda Adelia Marwah",
    role: "Bendahara 2",
    division: "Bendahara",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Imanda A Marwah.png",
    quote: "Mengelola anggaran secara bijak and efisien untuk setiap kegiatan pengabdian.",
    instagram: "https://instagram.com"
  },

  // Publikasi, Dekorasi & Dokumentasi (PDD)
  {
    id: "7",
    name: "Maulana Hamzah",
    role: "Anggota PDD",
    division: "Publikasi, Dekorasi & Dokumentasi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Maulana Hamzah.png",
    quote: "Mengabadikan setiap momen pengabdian dan menyebarkan kebermanfaatan melalui visual.",
    instagram: "https://instagram.com"
  },
  {
    id: "8",
    name: "Nur Hasanah",
    role: "Anggota PDD",
    division: "Publikasi, Dekorasi & Dokumentasi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Nur Hasanah.png",
    quote: "Visualisasi kreatif untuk memperkenalkan potensi Desa Walahar kepada dunia luar.",
    instagram: "https://instagram.com"
  },
  {
    id: "9",
    name: "Ilham Hidayatullah",
    role: "Anggota PDD",
    division: "Publikasi, Dekorasi & Dokumentasi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Ilham Hidayatullah.png",
    quote: "Mendokumentasikan senyum dan perjuangan masyarakat Desa Walahar dalam lensa pengabdian.",
    instagram: "https://instagram.com"
  },

  // Humas
  {
    id: "10",
    name: "Lita Amelia Paujiah",
    role: "Anggota Humas",
    division: "Humas",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Lita Amelia Paujiah.png",
    quote: "Membangun jembatan komunikasi yang harmonis antara mahasiswa dan masyarakat Walahar.",
    instagram: "https://instagram.com"
  },
  {
    id: "11",
    name: "Lyra Apriyanti",
    role: "Anggota Humas",
    division: "Humas",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Lyra Apriyanti.png",
    quote: "Mendengar aspirasi warga dan menyampaikan pesan pengabdian dengan kehangatan.",
    instagram: "https://instagram.com"
  },
  {
    id: "12",
    name: "Valentino Dwi Herlambang",
    role: "Anggota Humas",
    division: "Humas",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Valentino Dwi H.png",
    quote: "Kolaborasi aktif dan komunikasi efektif bersama aparat desa dan warga setempat.",
    instagram: "https://instagram.com"
  },

  // Peralatan & Logistik
  {
    id: "13",
    name: "Saida Rahma Sinta",
    role: "Anggota Peralatan & Logistik",
    division: "Peralatan & Logistik",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Saida Rahma Sinta.png",
    quote: "Kesiapan logistik yang matang mendukung kelancaran setiap program di lapangan.",
    instagram: "https://instagram.com"
  },
  {
    id: "14",
    name: "Nasywa Salsabila",
    role: "Anggota Peralatan & Logistik",
    division: "Peralatan & Logistik",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Nasywa Salsabila.png",
    quote: "Menyediakan kebutuhan operasional tim demi efektivitas kerja kelompok.",
    instagram: "https://instagram.com"
  },
  {
    id: "15",
    name: "Sephia Putri Maharani",
    role: "Anggota Peralatan & Logistik",
    division: "Peralatan & Logistik",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Sephia Putri M.png",
    quote: "Bekerja di balik layar untuk memastikan seluruh sarana dan prasarana siap pakai.",
    instagram: "https://instagram.com"
  },
  {
    id: "16",
    name: "Farras Alya Kamaluddin",
    role: "Anggota Peralatan & Logistik",
    division: "Peralatan & Logistik",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Farras Alya K.png",
    quote: "Manajemen logistik yang solid adalah kunci kelancaran setiap acara KKN.",
    instagram: "https://instagram.com"
  },
  {
    id: "17",
    name: "Ahmad Gunadi",
    role: "Anggota Peralatan & Logistik",
    division: "Peralatan & Logistik",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Ahmad Gunadi.png",
    quote: "Sigap dan cepat dalam memenuhi kebutuhan taktis tim di lapangan.",
    instagram: "https://instagram.com"
  },

  // Konsumsi
  {
    id: "18",
    name: "Iyan Nur Alfiana",
    role: "Anggota Konsumsi",
    division: "Konsumsi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Iyan Nur Alfiana.png",
    quote: "Menjaga energi dan stamina seluruh tim melalui asupan konsumsi yang sehat.",
    instagram: "https://instagram.com"
  },
  {
    id: "19",
    name: "Hanifah Dinung Asamiyah",
    role: "Anggota Konsumsi",
    division: "Konsumsi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Hanifah Dinung A.png",
    quote: "Nutrisi yang baik adalah bahan bakar utama semangat pengabdian tim KKN.",
    instagram: "https://instagram.com"
  },
  {
    id: "20",
    name: "Imas Maemunah",
    role: "Anggota Konsumsi",
    division: "Konsumsi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Imas Maemunah.png",
    quote: "Menyajikan makanan dengan kebersihan dan cinta demi kesehatan bersama.",
    instagram: "https://instagram.com"
  },
  {
    id: "21",
    name: "Muhammad Faiz Ramadhan",
    role: "Anggota Konsumsi",
    division: "Konsumsi",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/M.Faiz Ramadhan.png",
    quote: "Memastikan kebutuhan pangan harian tim dan tamu undangan terpenuhi dengan baik.",
    instagram: "https://instagram.com"
  },

  // Seksi Acara
  {
    id: "22",
    name: "Ivana Sarah Namadear",
    role: "Anggota Seksi Acara",
    division: "Seksi Acara",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Ivana Sarah N.png",
    quote: "Merancang jalannya acara yang edukatif, interaktif, and penuh manfaat bagi warga.",
    instagram: "https://instagram.com"
  },
  {
    id: "23",
    name: "Mohamad Ridwan",
    role: "Anggota Seksi Acara",
    division: "Seksi Acara",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Mohamad Ridwan.png",
    quote: "Mengatur jalannya agenda KKN agar tepat waktu, efektif, dan terstruktur.",
    instagram: "https://instagram.com"
  },
  {
    id: "24",
    name: "Tedy Haryanto",
    role: "Anggota Seksi Acara",
    division: "Seksi Acara",
    university: "Universitas Buana Perjuangan Karawang",
    avatar: "/images/Foto_Anggota/Tedy Haryanto.png",
    quote: "Mengoordinasikan jalannya kegiatan lapangan agar berjalan lancar dari awal hingga akhir.",
    instagram: "https://instagram.com"
  }
];
