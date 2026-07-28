"use client";

import Image from "next/image";
import styles from "./HeroSlider.module.css";

const row1Images = [
  { src: "/images/grup_kkn.png", title: "Kelompok KKN Desa Walahar" },
  { src: "/images/group-members.jpg", title: "Tim Pengabdian UBP Karawang" },
  { src: "/images/Foto_Anggota/Ilham Hidayatullah.png", title: "Ilham Hidayatullah" },
  { src: "/images/Foto_Anggota/M.Faiz Ramadhan.png", title: "M. Faiz Ramadhan" },
  { src: "/images/Foto_Anggota/Valentino Dwi H.png", title: "Valentino Dwi H." },
  { src: "/images/Foto_Anggota/Luthfi Rafananda Naufal.png", title: "Luthfi Rafananda N." },
  { src: "/images/Foto_Anggota/Arrizal Sifaunafi.png", title: "Arrizal Sifaunafi" },
];

const row2Images = [
  { src: "/images/Foto_Anggota/Cintya Luthfitasari.png", title: "Cintya Luthfitasari" },
  { src: "/images/Foto_Anggota/Farras Alya K.png", title: "Farras Alya K." },
  { src: "/images/Foto_Anggota/Hanifah Dinung A.png", title: "Hanifah Dinung A." },
  { src: "/images/Foto_Anggota/Imanda A Marwah.png", title: "Imanda A. Marwah" },
  { src: "/images/Foto_Anggota/Imas Maemunah.png", title: "Imas Maemunah" },
  { src: "/images/Foto_Anggota/Ivana Sarah N.png", title: "Ivana Sarah N." },
  { src: "/images/Foto_Anggota/Lyra Apriyanti.png", title: "Lyra Apriyanti" },
];

export default function HeroSlider() {
  const row1Duplicated = [...row1Images, ...row1Images];
  const row2Duplicated = [...row2Images, ...row2Images];

  return (
    <div className={styles.sliderDeck}>
      {/* Continuous Marquee Row 1 (Leftward Continuous Scroll) */}
      <div className={styles.marqueeRow}>
        <div className={styles.marqueeTrackLeft}>
          {row1Duplicated.map((item, index) => (
            <div key={`row1-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 180px, 240px"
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
            <div key={`row2-${index}`} className={styles.slideCard}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 180px, 240px"
                className={styles.cardImage}
              />
              <div className={styles.cardOverlay}>
                <span className={styles.cardTag}>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle edge fade gradient mask */}
      <div className={styles.edgeFadeLeft} />
      <div className={styles.edgeFadeRight} />
    </div>
  );
}
