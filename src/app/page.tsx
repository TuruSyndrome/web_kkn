import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaMapMarkerAlt, FaUsers, FaTasks, FaRegNewspaper } from "react-icons/fa";
import { teamMembers } from "@/data/team";
import { workPrograms } from "@/data/programs";
import { getAllPosts } from "@/utils/markdown";
import BlogCard from "@/components/BlogCard/BlogCard";
import ProgramCard from "@/components/ProgramCard/ProgramCard";
import styles from "./page.module.css";

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);
  const featuredPrograms = workPrograms.slice(0, 3);

  return (
    <div className={styles.homeWrapper}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={`${styles.heroContainer} container`}>
          <div className={styles.heroContent}>
            <div className={styles.logoBadgeWrapper}>
              <Image
                src="/images/logo-kkn1.png"
                alt="Logo Resmi KKN Walahar"
                width={90}
                height={90}
                className={styles.heroLogo}
                priority
              />
              <Image
                src="/images/logo_ubp.png"
                alt="Logo Universitas Buana Perjuangan Karawang"
                width={90}
                height={90}
                className={styles.heroLogoUbp}
                priority
              />
            </div>
            <h1 className={styles.heroTitle}>
              Mengabdi dengan Sinergi di <span className="text-gradient-primary">Desa Walahar</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Platform informasi dan publikasi kegiatan Kuliah Kerja Nyata (KKN) mahasiswa Universitas Buana Perjuangan Karawang. Kami hadir membawa inovasi demi kemakmuran dan kesejahteraan desa.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/program" className="btn btn-primary">
                Lihat Program Kerja <FaTasks />
              </Link>
              <Link href="/blog" className="btn btn-outline">
                Baca Blog <FaArrowRight />
              </Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/images/grup_kkn.png"
              alt="Foto Bersama Anggota KKN Walahar"
              width={600}
              height={400}
              className={styles.heroImage}
              priority
            />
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

      {/* Group Members Section (Sesuai Permintaan User!) */}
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
              Seluruh Program Kerja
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
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyBlog}>
              <p>Belum ada artikel yang diterbitkan. Hubungi administrator.</p>
            </div>
          )}

          <div className={styles.viewMoreWrapper}>
            <Link href="/blog" className="btn btn-outline">
              Kunjungi Halaman Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
