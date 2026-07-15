import { 
  FaBookReader, 
  FaStore, 
  FaHeartbeat, 
  FaTree,
  FaPills,
  FaBriefcaseMedical,
  FaTint,
  FaRecycle,
  FaSchool,
  FaTrashAlt,
  FaWhatsapp,
  FaFileInvoiceDollar,
  FaUsers,
  FaBullhorn,
  FaImage,
  FaLaptopCode,
  FaHandsWash,
  FaChartLine,
  FaGavel,
  FaLightbulb,
  FaCogs,
  FaTools,
  FaHandsHelping,
  FaChartBar
} from "react-icons/fa";
import { ProgramStatus } from "@/data/programs";
import styles from "./ProgramCard.module.css";

interface ProgramCardProps {
  title: string;
  description: string;
  category: string;
  status: ProgramStatus;
  progressPercent: number;
  targetAudience: string;
  iconName: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FaBookReader: FaBookReader,
  FaStore: FaStore,
  FaHeartbeat: FaHeartbeat,
  FaTree: FaTree,
  FaPills: FaPills,
  FaBriefcaseMedical: FaBriefcaseMedical,
  FaTint: FaTint,
  FaRecycle: FaRecycle,
  FaSchool: FaSchool,
  FaTrashAlt: FaTrashAlt,
  FaWhatsapp: FaWhatsapp,
  FaFileInvoiceDollar: FaFileInvoiceDollar,
  FaUsers: FaUsers,
  FaBullhorn: FaBullhorn,
  FaImage: FaImage,
  FaLaptopCode: FaLaptopCode,
  FaHandsWash: FaHandsWash,
  FaChartLine: FaChartLine,
  FaGavel: FaGavel,
  FaLightbulb: FaLightbulb,
  FaCogs: FaCogs,
  FaTools: FaTools,
  FaHandsHelping: FaHandsHelping,
  FaChartBar: FaChartBar
};

export default function ProgramCard({
  title,
  description,
  category,
  status,
  progressPercent,
  targetAudience,
  iconName
}: ProgramCardProps) {
  const IconComponent = iconMap[iconName] || FaBookReader;

  // Map status class
  const getStatusClass = (status: ProgramStatus) => {
    switch (status) {
      case "Completed":
        return styles.statusCompleted;
      case "In Progress":
        return styles.statusInProgress;
      case "Planned":
        return styles.statusPlanned;
      default:
        return "";
    }
  };

  const getStatusText = (status: ProgramStatus) => {
    switch (status) {
      case "Completed":
        return "Selesai";
      case "In Progress":
        return "Berjalan";
      case "Planned":
        return "Direncanakan";
      default:
        return status;
    }
  };

  return (
    <div className={`${styles.card} glass-card`}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <IconComponent className={styles.icon} />
        </div>
        <span className={`${styles.statusBadge} ${getStatusClass(status)}`}>
          {getStatusText(status)}
        </span>
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.footer}>
        <div className={styles.targetWrapper}>
          <span className={styles.label}>Sasaran:</span>
          <span className={styles.value}>{targetAudience}</span>
        </div>

        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <span className={styles.label}>Progres</span>
            <span className={styles.value}>{progressPercent}%</span>
          </div>
          <div className={styles.progressBarBg}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
export type { ProgramCardProps };
