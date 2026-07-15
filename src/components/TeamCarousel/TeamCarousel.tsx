"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa";
import { TeamMember } from "@/data/team";
import styles from "./TeamCarousel.module.css";

interface TeamCarouselProps {
  members: TeamMember[];
}

export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <div className={`${styles.memberCard} glass-card`}>
      <div className={styles.avatarContainer}>
        <Image
          src={member.avatar}
          alt={member.name}
          width={110}
          height={110}
          className={styles.avatar}
        />
      </div>

      <div className={styles.memberInfo}>
        <h4 className={styles.memberName}>{member.name}</h4>
        <span className={styles.memberRole}>{member.role}</span>
        <p className={styles.quote}>&ldquo;{member.quote}&rdquo;</p>
        
        {member.instagram && (
          <div className={styles.socials}>
            <a 
              href={member.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.socialLink} 
              aria-label={`Instagram ${member.name}`}
            >
              <FaInstagram />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TeamCarousel({ members }: TeamCarouselProps) {
  const divisions = [
    {
      name: "Inti",
      fullName: "BPH / Pimpinan Inti",
      members: members.filter(m => m.division === "Inti")
    },
    {
      name: "Sekretariat",
      members: members.filter(m => m.division === "Sekretariat")
    },
    {
      name: "Bendahara",
      members: members.filter(m => m.division === "Bendahara")
    },
    {
      name: "PDD",
      fullName: "Publikasi, Dekorasi & Dokumentasi",
      members: members.filter(m => m.division === "Publikasi, Dekorasi & Dokumentasi")
    },
    {
      name: "Humas",
      members: members.filter(m => m.division === "Humas")
    },
    {
      name: "Logistik",
      fullName: "Peralatan & Logistik",
      members: members.filter(m => m.division === "Peralatan & Logistik")
    },
    {
      name: "Konsumsi",
      members: members.filter(m => m.division === "Konsumsi")
    },
    {
      name: "Seksi Acara",
      members: members.filter(m => m.division === "Seksi Acara")
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay functionality (unconditional)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex === divisions.length - 1 ? 0 : prevIndex + 1));
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(interval);
  }, [divisions.length]);

  return (
    <div className={styles.carouselContainer}>
      {/* Main Slide Area with Horizontal Sliding Track */}
      <div className={styles.slideArea}>
        <div 
          className={styles.sliderTrack}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {divisions.map((div, idx) => (
            <div key={idx} className={styles.slide}>
              <div className={styles.divisionHeader}>
                <h3 className={styles.divTitle}>{div.fullName || div.name}</h3>
                <span className={styles.memberCount}>{div.members.length} Anggota</span>
              </div>

              <div className={styles.membersGrid}>
                {div.members.map(member => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className={styles.dotsContainer}>
        {divisions.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${activeIndex === idx ? styles.activeDot : ""}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to division ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
