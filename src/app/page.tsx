import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaTasks, FaUsers, FaRegNewspaper } from "react-icons/fa";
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
      {/* Hero Section Redesign (Matching Screenshot + Continuous Image Slider) */}
      <section className={styles.heroSection}>
        <div className={`${styles.heroGridContainer} container`}>
          
          {/* Left Column: UI MINDSET / designer */}
          <div className={styles.heroColLeft}>
            <span className="text-accent-blue">UI MINDSET</span>
            <h1 className={styles.heroTitleLeft}>designer</h1>
            <p className={styles.heroSubtitle}>
              Membuat tampilan web yang clean, modern, dan mudah digunakan.
            </p>
          </div>

          {/* Center Column: Continuous Auto-Scrolling Slider (Requirement 1) */}
          <div className={styles.heroColCenter}>
            <HeroSlider />
          </div>

          {/* Right Column: LOGIC MINDSET / <coder> & code preview */}
          <div className={styles.heroColRight}>
            <span className="text-accent-blue">LOGIC MINDSET</span>
            <h1 className={styles.heroTitleRight}>&lt;coder&gt;</h1>
            <p className={styles.heroSubtitle}>
              Membangun website dan custom program yang cepat, rapi, dan efisien.
            </p>
            
            {/* Code Snippet Box directly matching screenshot aesthetics */}
            <div className={styles.codeBox}>
              <pre>
                <code>{`<main>
  <section className="portfolio">
    const skill = design + code;
  </section>
</main>`}</code>
              </pre>
            </div>
          </div>

        </div>

        {/* Divider Section: TRUSTED COLLABORATION (Matching Screenshot) */}
        <div className={`${styles.trustedSection} container`}>
          <div className={styles.trustedDividerWrapper}>
            <div className={styles.trustedDividerLine} />
            <span className={styles.trustedLabel}>TRUSTED COLLABORATION</span>
            <div className={styles.trustedDividerLine} />
          </div>
          <p className={styles.trustedSubtitle}>
            Project dan kolaborasi yang pernah saya kerjakan.
          </p>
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
