"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaImages, FaTimes, FaCalendarAlt } from "react-icons/fa";
import { galleryItems, GalleryItem } from "@/data/gallery";
import styles from "./galeri.module.css";

export default function GaleriPage() {
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categories = ["Semua", "Pendidikan", "UMKM", "Lingkungan", "Seremonial"];

  const filteredItems = activeFilter === "Semua"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
  };

  useEffect(() => {
    if (selectedItem && dialogRef.current) {
      dialogRef.current.showModal();
    }
  }, [selectedItem]);

  const closeLightbox = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    setSelectedItem(null);
  };

  // Close when clicking backdrop
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeLightbox();
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Header section */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}><FaImages /></div>
            <h1 className={styles.title}>Galeri Kegiatan KKN</h1>
            <p className={styles.subtitle}>
              Kumpulan dokumentasi momen, partisipasi aktif, dan aksi nyata tim KKN Walahar bersama warga desa.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Masonry Gallery */}
      <section className={styles.gallerySection}>
        <div className="container">
          {/* Categories Tab */}
          <div className={styles.tabsContainer}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.tabBtn} ${activeFilter === category ? styles.tabBtnActive : ""}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {filteredItems.length > 0 ? (
            <div className={styles.galleryGrid}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`${styles.galleryCard} glass-card`}
                  onClick={() => openLightbox(item)}
                >
                  <div className={styles.imageWrapper}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={270}
                      className={styles.image}
                    />
                    <span className={styles.cardCategory}>{item.category}</span>
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <div className={styles.cardMeta}>
                      <FaCalendarAlt />
                      <span>{new Date(item.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p>Belum ada dokumentasi untuk kategori ini.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Dialog (Modern & Accessible Native dialog) */}
      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        onClick={handleDialogClick}
        onClose={closeLightbox}
      >
        {selectedItem && (
          <div className={styles.lightboxContent}>
            <button
              onClick={closeLightbox}
              className={styles.closeBtn}
              aria-label="Tutup Detail"
            >
              <FaTimes />
            </button>
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                width={800}
                height={530}
                className={styles.lightboxImage}
                priority
              />
            </div>
            <div className={styles.lightboxDetails}>
              <span className="badge badge-primary">{selectedItem.category}</span>
              <h2>{selectedItem.title}</h2>
              <div className={styles.lightboxMeta}>
                <FaCalendarAlt />
                <span>
                  {new Date(selectedItem.date).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}
                </span>
              </div>
              <p>{selectedItem.description}</p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
