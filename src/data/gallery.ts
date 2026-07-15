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
    image: "/images/grup_kkn.png",
    category: "Seremonial",
    date: "2026-07-01"
  },
  {
    id: "gal-2",
    title: "Kegiatan Belajar Mengajar di Pojok Baca",
    description: "Suasana keceriaan anak-anak desa saat belajar matematika dan bahasa Inggris dasar bersama divisi pendidikan.",
    image: "/images/grup_kkn.png",
    category: "Pendidikan",
    date: "2026-07-04"
  },
  {
    id: "gal-3",
    title: "Pendampingan UMKM Pepes Walahar",
    description: "Diskusi bersama salah satu pelaku usaha pepes mengenai pembuatan akun merchant dan strategi foto produk.",
    image: "/images/grup_kkn.png",
    category: "UMKM",
    date: "2026-07-06"
  },
  {
    id: "gal-4",
    title: "Aksi Bersih Dekat Bendungan Walahar",
    description: "Tim KKN bersama karang taruna bahu-membahu membersihkan sampah plastik di area sekitar bendungan bersejarah.",
    image: "/images/grup_kkn.png",
    category: "Lingkungan",
    date: "2026-07-08"
  }
];
