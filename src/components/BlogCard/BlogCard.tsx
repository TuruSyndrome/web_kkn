import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaCalendarAlt, FaUser } from "react-icons/fa";
import styles from "./BlogCard.module.css";

interface BlogCardProps {
  title: string;
  date: string;
  excerpt: string;
  category: string;
  slug: string;
  coverImage?: string;
  author?: string;
  externalLink?: string;
}

export default function BlogCard({
  title,
  date,
  excerpt,
  category,
  slug,
  coverImage = "/images/grup_kkn.png",
  author = "Tim KKN Walahar",
  externalLink
}: BlogCardProps) {
  // Format date to local Indonesian style
  const formattedDate = new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const href = externalLink || `/blog/${slug}`;
  const targetProps = externalLink ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <article className={`${styles.card} glass-card`}>
      <div className={styles.imageWrapper}>
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={styles.image}
        />
        <span className={`${styles.categoryBadge} badge badge-primary`}>
          {category}
        </span>
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <FaCalendarAlt className={styles.metaIcon} />
            {formattedDate}
          </span>
          <span className={styles.metaItem}>
            <FaUser className={styles.metaIcon} />
            {author}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link href={href} {...targetProps}>{title}</Link>
        </h3>
        <p className={styles.excerpt}>{excerpt}</p>

        <Link href={href} className={styles.readMoreLink} {...targetProps}>
          Baca Selengkapnya <FaArrowRight className={styles.arrowIcon} />
        </Link>
      </div>
    </article>
  );
}
