"use client";

import Image from "next/image";
import styles from "./HeroSlider.module.css";

interface HeroSliderProps {
  images?: string[];
}

const defaultImages = [
  "/images/grup_kkn.png",
  "/images/group-members.jpg",
  "/images/Foto_Anggota/Ilham Hidayatullah.png",
  "/images/Foto_Anggota/M.Faiz Ramadhan.png",
  "/images/Foto_Anggota/Valentino Dwi H.png",
  "/images/Foto_Anggota/Luthfi Rafananda Naufal.png",
  "/images/Foto_Anggota/Arrizal Sifaunafi.png",
  "/images/Foto_Anggota/Cintya Luthfitasari.png",
  "/images/Foto_Anggota/Farras Alya K.png",
];

export default function HeroSlider({ images = defaultImages }: HeroSliderProps) {
  // Duplicate array to ensure seamless infinite continuous loop without stop
  const duplicatedImages = [...images, ...images];

  return (
    <div className={styles.sliderFrame}>
      <div className={styles.sliderContainer}>
        <div className={styles.sliderTrack}>
          {duplicatedImages.map((src, index) => (
            <div key={`${src}-${index}`} className={styles.slideItem}>
              <Image
                src={src}
                alt={`Kegiatan KKN Walahar ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className={styles.slideImage}
                priority={index < 2}
              />
              <div className={styles.imageOverlay} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
