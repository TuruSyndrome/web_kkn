import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaTasks, FaUsers, FaRegNewspaper, FaMapMarkerAlt, FaGraduationCap, FaHandsHelping, FaCheckCircle } from "react-icons/fa";
import { teamMembers } from "@/data/team";
import { workPrograms } from "@/data/programs";
import { getAllPosts } from "@/utils/markdown";
import BlogCard from "@/components/BlogCard/BlogCard";
import ProgramCard from "@/components/ProgramCard/ProgramCard";
import HeroSlider from "@/components/HeroSlider/HeroSlider";
import styles from "./page.module.css";

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);
  const featuredPrograms = workPrograms.slice(0, 3);

  return (
    <div className={styles.homeWrapper}>
      {/* Hero Section (Revisi: KKN Focused, Clean Black & White Theme) */}
      <section className={styles.heroSection}>
        <div className={`${styles.heroHeaderContainer} container`}>
          
          {/* Top Pill Badge */}
          <div className={styles.heroBadge}>
            <span className={styles.badgeDot} />
            <span>PENGABDIAN MASYARAKAT KKN 2026</span>
            <span className={styles.badgeDivider}>•</span>
            <span className={styles.badgeSub}>DESA WALAHAR, KARAWANG</span>
          </div>

          {/* Main Headline */}
          <h1 className={styles.heroMainTitle}>
            Mengabdi dengan Sinergi, <br />
            <span className={styles.heroTitleSub}>Bermitra Membangun Desa.</span>
          </h1>

          {/* Subheadline Description */}
          <p className={styles.heroDescription}>
            Platform resmi informasi dan transparansi kegiatan Kuliah Kerja Nyata (KKN) mahasiswa Universitas Buana Perjuangan Karawang di Desa Walahar. Kami hadir membawa inovasi pendidikan, digitalisasi UMKM, kesehatan warga, dan kelestarian lingkungan.
          </p>

          {/* Call to Action Buttons */}
          <div className={styles.heroActions}>
            <Link href="/program" className="btn btn-primary">
              Lihat Program Kerja <FaTasks />
            </Link>
            <Link href="/profil" className="btn btn-outline">
              Profil 24 Mahasiswa KKN <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Continuous Auto-Scrolling Photo Deck (Requirement 1 - Continuous Image Slider) */}
        <div className={styles.heroSliderSection}>
          <HeroSlider />
        </div>

        {/* Key Information Highlight Bar */}
        <div className={`${styles.heroHighlightsContainer} container`}>
          <div className={styles.highlightItem}>
            <FaMapMarkerAlt className={styles.highlightIcon} />
            <div className={styles.highlightInfo}>
              <span className={styles.highlightTitle}>Desa Walahar</span>
              <span className={styles.highlightSub}>Kec. Klari, Kab. Karawang</span>
            </div>
          </div>

          <div className={styles.highlightDivider} />

          <div className={styles.highlightItem}>
            <FaGraduationCap className={styles.highlightIcon} />
            <div className={styles.highlightInfo}>
              <span className={styles.highlightTitle}>UBP Karawang</span>
              <span className={styles.highlightSub}>Univ. Buana Perjuangan</span>
            </div>
          </div>

          <div className={styles.highlightDivider} />

          <div className={styles.highlightItem}>
            <FaUsers className={styles.highlightIcon} />
            <div className={styles.highlightInfo}>
              <span className={styles.highlightTitle}>24 Mahasiswa</span>
              <span className={styles.highlightSub}>Lintas Fakultas & Prodi</span>
            </div>
          </div>

          <div className={styles.highlightDivider} />

          <div className={styles.highlightItem}>
            <FaCheckCircle className={styles.highlightIcon} />
            <div className={styles.highlightInfo}>
              <span className={styles.highlightTitle}>9 Program Kerja</span>
              <span className={styles.highlightSub}>Terencana & Berkelanjutan</span>
            </div>
          </div>
        </div>

        {/* Trusted Collaboration & Partner Support Divider */}
        <div className={`${styles.trustedSection} container`}>
          <div className={styles.trustedDividerWrapper}>
            <div className={styles.trustedDividerLine} />
            <span className={styles.trustedLabel}>KOLABORASI & DUKUNGAN PENGABDIAN</span>
            <div className={styles.trustedDividerLine} />
          </div>
          <div className={styles.partnerBadges}>
            <span className={styles.partnerBadge}>Pemerintah Desa Walahar</span>
            <span className={styles.partnerBadge}>UBP Karawang</span>
            <span className={styles.partnerBadge}>LPPM UBP Karawang</span>
            <span className={styles.partnerBadge}>Karang Taruna Walahar</span>
            <span className={styles.partnerBadge}>Pelaku UMKM Walahar</span>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className={styles.statsSection}>
        <div className={`${styles.statsContainer} container glass-card`}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>9</span>
            <span className={styles.statLabel}>Program Kerja</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>24</span>
            <span className={styles.statLabel}>Mahasiswa KKN</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>30 Hari</span>
            <span className={styles.statLabel}>Masa Pengabdian</span>
          </div>
        </div>
      </section>

      {/* Group Members Section */}
      <section className={styles.membersSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}><FaUsers /></div>
            <h2 className={styles.sectionTitle}>Anggota Kelompok KKN</h2>
            <p className={styles.sectionDescription}>
              Kenali mahasiswa Universitas Buana Perjuangan Karawang yang diterjunkan langsung mengabdi untuk Desa Walahar.
            </p>
          </div>

          <div className={styles.membersGrid}>
            {teamMembers.map((member) => (
              <div key={member.id} className={`${styles.memberCard} glass-card`}>
                <div className={styles.avatarWrapper}>
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={100}
                    height={100}
                    className={styles.memberAvatar}
                  />
                </div>
                <h3 className={styles.memberName}>{member.name}</h3>
                <span className={styles.memberRole}>{member.role}</span>
                <span className={styles.memberUniv}>{member.university}</span>
                <p className={styles.memberQuote}>&ldquo;{member.quote}&rdquo;</p>
              </div>
            ))}
          </div>

          <div className={styles.viewMoreWrapper}>
            <Link href="/profil" className="btn btn-outline">
              Lihat Profil Lengkap Tim
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section className={styles.programsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}><FaTasks /></div>
            <h2 className={styles.sectionTitle}>Program Kerja Unggulan</h2>
            <p className={styles.sectionDescription}>
              Fokus program pengabdian kami mencakup sektor pendidikan, digitalisasi UMKM, kesehatan warga, dan pelestarian lingkungan desa.
            </p>
          </div>

          <div className={styles.programsGrid}>
            {featuredPrograms.map((program) => (
              <div key={program.id}>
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

          <div className={styles.viewMoreWrapper}>
            <Link href="/program" className="btn btn-primary">
              Seluruh Program Kerja <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Section */}
      <section className={styles.blogSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}><FaRegNewspaper /></div>
            <h2 className={styles.sectionTitle}>Kabar & Artikel KKN</h2>
            <p className={styles.sectionDescription}>
              Ikuti catatan harian kegiatan, publikasi program kerja, dan berita terkini pengabdian kami di Desa Walahar.
            </p>
          </div>

          {latestPosts.length > 0 ? (
            <div className={styles.blogGrid}>
              {latestPosts.map((post) => (
                <div key={post.slug}>
                  <BlogCard
                    title={post.title}
                    date={post.date}
                    excerpt={post.excerpt}
                    category={post.category}
                    slug={post.slug}
                    coverImage={post.coverImage}
                    author={post.author}
                    externalLink={post.externalLink}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyBlog}>
              <p>Belum ada artikel yang diterbitkan.</p>
            </div>
          )}

          <div className={styles.viewMoreWrapper}>
            <Link href="/blog" className="btn btn-outline">
              Kunjungi Halaman Blog <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
