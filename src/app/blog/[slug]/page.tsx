import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaCalendarAlt, FaUser, FaArrowLeft } from "react-icons/fa";
import { getPostBySlug, getAllPosts } from "@/utils/markdown";
import styles from "./detail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan"
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <article className={styles.articlePage}>
      <div className="container">
        <Link href="/blog" className={styles.backBtn}>
          <FaArrowLeft /> Kembali ke Daftar Blog
        </Link>
        
        <header className={styles.header}>
          <span className="badge badge-primary">{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <FaCalendarAlt /> {formattedDate}
            </span>
            <span className={styles.metaItem}>
              <FaUser /> {post.author}
            </span>
          </div>
        </header>

        {post.coverImage && (
          <div className={styles.coverWrapper}>
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className={styles.coverImage}
              priority
            />
          </div>
        )}

        <div 
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}
export type { PageProps as BlogPostDetailPageProps };
