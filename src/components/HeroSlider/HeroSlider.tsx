"use client";

import Image from "next/image";
import styles from "./HeroSlider.module.css";

const row1Gallery = [
  { src: "/images/galeri/penerimaan_kkn.jpg", title: "Penerimaan KKN di Balai Desa" },
  { src: "/images/galeri/pendidikan_sd.jpg", title: "Edukasi Eco-Learning di SD" },
  { src: "/images/galeri/umkm_pepes.jpg", title: "Pendampingan UMKM Pepes Walahar" },
  { src: "/images/grup_kkn.png", title: "Foto Bersama KKN Desa Walahar" },
];

const row2Gallery = [
  { src: "/images/galeri/lilin_aromaterapi.jpg", title: "Workshop Lilin Aromaterapi" },
  { src: "/images/galeri/bersih_bendungan.jpg", title: "Aksi Bersih Bendungan Walahar" },
  { src: "/images/galeri/bank_sampah_digital.jpg", title: "Bank Sampah Digital Walahar" },
  { src: "/images/group-members.jpg", title: "Tim Pengabdian UBP Karawang" },
];

export default function HeroSlider() {
  const row1Duplicated = [...row1Gallery, ...row1Gallery, ...row1Gallery];
  const row2Duplicated = [...row2Gallery, ...row2Gallery, ...row2Gallery];

  return (
    <div className={styles.sliderDeck}>
      {/* Continuous Marquee Row 1 (Leftward Continuous Scroll) */}
      <div className={styles.marqueeRow}>
        <div className={styles.marqueeTrackLeft}>
          {row1Duplicated.map((item, index) => (
            <div key={`gal1-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 200px, 300px"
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
            <div key={`gal2-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 200px, 300px"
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
