import { FaUsers, FaUniversity } from "react-icons/fa";
import { teamMembers } from "@/data/team";
import TeamCarousel from "@/components/TeamCarousel/TeamCarousel";
import styles from "./profil.module.css";

export const metadata = {
  title: "Profil Tim KKN Walahar 2026",
  description: "Kenali mahasiswa pelaksana Kuliah Kerja Nyata (KKN) Universitas Buana Perjuangan Karawang di Desa Walahar beserta struktur organisasi kelompok."
};

export default function ProfilPage() {
  return (
    <div className={styles.pageWrapper}>
      {/* Banner/Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}><FaUsers /></div>
            <h1 className={styles.title}>Profil Tim KKN Walahar 2026</h1>
            <p className={styles.subtitle}>
              Kolaborasi mahasiswa dari berbagai disiplin ilmu Universitas Buana Perjuangan Karawang untuk dedikasi dan pengabdian nyata kepada masyarakat Desa Walahar.
            </p>
          </div>
        </div>
      </section>

      {/* University Section */}
      <section className={styles.univSection}>
        <div className="container">
          <div className={`${styles.univCard} glass-card`}>
            <div className={styles.univIcon}><FaUniversity /></div>
            <div className={styles.univText}>
              <h3>Universitas Buana Perjuangan Karawang</h3>
              <p>
                Tim mahasiswa KKN Desa Walahar mengabdi secara kolaboratif guna memberdayakan masyarakat, mengembangkan potensi desa, dan memperkuat infrastruktur digital untuk kemajuan bersama.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className={styles.chartSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Struktur Organisasi KKN</h2>
          
          {/* Team Carousel including Inti division */}
          <div className={styles.carouselSection}>
            <TeamCarousel members={teamMembers} />
          </div>
        </div>
      </section>
    </div>
  );
}
