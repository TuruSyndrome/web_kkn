import { FaRegNewspaper } from "react-icons/fa";
import { getAllPosts } from "@/utils/markdown";
import BlogCard from "@/components/BlogCard/BlogCard";
import styles from "./blog.module.css";

export const metadata = {
  title: "Blog & Kabar KKN Desa Walahar",
  description: "Daftar catatan harian, dokumentasi, kabar terbaru, dan laporan pengabdian tim KKN mahasiswa  di Desa Walahar."
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className={styles.pageWrapper}>
      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}><FaRegNewspaper /></div>
            <h1 className={styles.title}>Kabar & Artikel KKN</h1>
            <p className={styles.subtitle}>
              Catatan harian, publikasi program kerja, dan artikel informatif dari kegiatan pengabdian kami selama di Desa Walahar.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Archive List */}
      <section className={styles.blogSection}>
        <div className="container">
          {posts.length > 0 ? (
            <div className={styles.blogGrid}>
              {posts.map((post) => (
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
            <div className={styles.emptyState}>
              <p>Belum ada artikel yang diterbitkan saat ini. Ikuti terus pembaruan kami!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
