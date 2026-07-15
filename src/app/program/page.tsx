"use client";

import { useState } from "react";
import { FaTasks } from "react-icons/fa";
import { workPrograms } from "@/data/programs";
import ProgramCard from "@/components/ProgramCard/ProgramCard";
import styles from "./program.module.css";

export default function ProgramPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = ["Semua", "Pendidikan", "UMKM & Ekonomi", "Kesehatan & Lingkungan"];

  const filteredPrograms = activeCategory === "Semua"
    ? workPrograms
    : workPrograms.filter(p => p.category === activeCategory);

  return (
    <div className={styles.pageWrapper}>
      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}><FaTasks /></div>
            <h1 className={styles.title}>Program Kerja KKN</h1>
            <p className={styles.subtitle}>
              Rencana aksi nyata dan program berkelanjutan yang dirancang untuk mendukung perkembangan Desa Walahar di berbagai sektor.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Grid */}
      <section className={styles.programsSection}>
        <div className="container">
          {/* Category Filter Tabs */}
          <div className={styles.tabsContainer}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.tabBtn} ${activeCategory === category ? styles.tabBtnActive : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Programs Grid */}
          {filteredPrograms.length > 0 ? (
            <div className={styles.programsGrid}>
              {filteredPrograms.map((program) => (
                <div key={program.id} className={styles.gridItem}>
                  <ProgramCard
                    title={program.title}
                    description={program.description}
                    category={program.category}
                    status={program.status}
                    progressPercent={program.progressPercent}
                    targetAudience={program.targetAudience}
                    iconName={program.icon}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p>Belum ada program kerja untuk kategori ini.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
