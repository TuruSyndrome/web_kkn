"use client";

import Image from "next/image";
import styles from "./HeroSlider.module.css";

const row1WebP = [
  { src: "/images/galeri/PERESMIAN_OLEH_KADES_WALAHAR.webp", title: "Peresmian KKN di Balai Desa Walahar" },
  { src: "/images/galeri/SEKOLAH_DASAR.webp", title: "Edukasi Interaktif Siswa SD Walahar" },
  { src: "/images/galeri/POSYANDU.webp", title: "Pelayanan Kesehatan Posyandu Warga" },
  { src: "/images/galeri/ECOENZYM.webp", title: "Pelatihan Pembuatan Eco-Enzyme Organik" },
  { src: "/images/galeri/JUMAT_BERSIH.webp", title: "Aksi Gotong Royong Jumat Bersih" },
  { src: "/images/galeri/OBSERVASI_PEMANFAATAN_ECDNGDONDOK.webp", title: "Observasi Potensi UMKM Lokal Desa" },
];

const row2WebP = [
  { src: "/images/galeri/SENAM_PAGI.webp", title: "Kegiatan Senam Sehat Bersama Warga" },
  { src: "/images/galeri/SOSIALISASI_3R.webp", title: "Sosialisasi Pemilahan Sampah 3R" },
  { src: "/images/galeri/POSYANDU2.webp", title: "Pemeriksaan Kesehatan Ibu & Balita" },
  { src: "/images/galeri/SEKOLAH_DASAR1.webp", title: "Edukasi Gaya Hidup Berkelanjutan di SD" },
  { src: "/images/galeri/MINGGU_BERSIH.webp", title: "Kerja Bakti Minggu Bersih Lingkungan" },
  { src: "/images/galeri/jumart_berkah.webp", title: "Program Peduli Sosial Jumat Berkah" },
];

export default function HeroSlider() {
  const row1Duplicated = [...row1WebP, ...row1WebP];
  const row2Duplicated = [...row2WebP, ...row2WebP];

  return (
    <div className={styles.sliderDeck}>
      {/* Continuous Marquee Row 1 (Leftward Continuous Scroll) */}
      <div className={styles.marqueeRow}>
        <div className={styles.marqueeTrackLeft}>
          {row1Duplicated.map((item, index) => (
            <div key={`webp1-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 220px, 320px"
                className={styles.cardImage}
              />
              <div className={styles.cardOverlay}>
                <span className={styles.cardTag}>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Marquee Row 2 (Rightward Continuous Scroll) */}
      <div className={styles.marqueeRow}>
        <div className={styles.marqueeTrackRight}>
          {row2Duplicated.map((item, index) => (
            <div key={`webp2-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 220px, 320px"
                className={styles.cardImage}
              />
              <div className={styles.cardOverlay}>
                <span className={styles.cardTag}>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fade gradient masks */}
      <div className={styles.edgeFadeLeft} />
      <div className={styles.edgeFadeRight} />
    </div>
  );
}
