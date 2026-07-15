import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaYoutube, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerContainer} container`}>
        <div className={styles.infoCol}>
          <div className={styles.logoRow}>
            <div className={styles.footerLogos}>
              <Image
                src="/images/logo-kkn1.png"
                alt="Logo KKN Walahar"
                width={35}
                height={35}
                className={styles.logoImg}
              />
              <Image
                src="/images/logo_ubp.png"
                alt="Logo UBP Karawang"
                width={35}
                height={35}
                className={styles.logoImg}
              />
            </div>
            <h4 className={styles.logoText}>KKN Walahar 2026</h4>
          </div>
          <p className={styles.description}>
            Program Kuliah Kerja Nyata (KKN) mahasiswa Universitas Buana Perjuangan Karawang.
            Mengabdi dengan sinergi untuk Walahar yang cerdas, sehat, dan berdaya.
          </p>
          <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Youtube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Tautan Pintas</h4>
          <ul className={styles.linkList}>
            <li><Link href="/">Beranda</Link></li>
            <li><Link href="/profil">Profil Tim</Link></li>
            <li><Link href="/program">Program Kerja</Link></li>
            <li><Link href="/galeri">Galeri Kegiatan</Link></li>
            <li><Link href="/blog">Blog & Berita</Link></li>
          </ul>
        </div>

        <div className={styles.contactCol}>
          <h4 className={styles.colTitle}>Sekretariat KKN</h4>
          <ul className={styles.contactList}>
            <li>
              <FaMapMarkerAlt className={styles.contactIcon} />
              <span>Dusun Walahar, Desa Walahar, Kec. Klari, Karawang, Jawa Barat</span>
            </li>
            <li>
              <FaEnvelope className={styles.contactIcon} />
              <a href="mailto:kknwalahar2026@gmail.com">kknwalahar2026@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.copyright}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} KKN Walahar. Dipersembahkan oleh Tim KKN UBP Karawang  x. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
