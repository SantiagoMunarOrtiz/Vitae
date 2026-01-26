import React from 'react';
import { AiOutlineCheckCircle, AiOutlineInfoCircle } from 'react-icons/ai';
import { FaBoxOpen } from 'react-icons/fa';
import styles from '../styles/TrackingResult.module.css';

interface TrackingData {
  guide: string;
  status: string;
  date: string;
  origin: string;
  destination: string;
  history: string[];
}

interface TrackingResultProps {
  data: TrackingData;
  onClose: () => void;
}

const TrackingResult = ({ data, onClose }: TrackingResultProps) => {
  // Determine if status is green or orange based on text
  const isDelivered = data.status.toLowerCase().includes('entregado');
  const statusColorClass = isDelivered ? styles.green : '';

  return (
    <div className={styles.resultCard}>
      {/* Header Section */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <p className={styles.guideLabel}>Guía - Sin novedad</p>
            <h2 className={styles.guideNumber}>{data.guide}</h2>
          </div>
          
          <div className={styles.statusBadge}>
            <div className={styles.statusIconWrapper}>
              <FaBoxOpen />
            </div>
            <div>
              <p className={styles.statusLabel}>Estado actual de tu envío</p>
              <p className={styles.statusText}>{data.status}</p>
              <p className={styles.statusDate}>Fecha estimada de entrega: {data.date}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className={styles.grid}>
        <div className={styles.detailCard}>
          <p className={styles.detailLabel}>Origen</p>
          <h3 className={styles.detailValue}>{data.origin}</h3>
          
          <div className={styles.progressBarBg}>
            <div 
              className={`${styles.progressBarFill} ${statusColorClass}`} 
              style={{ '--progress-width': '100%' } as React.CSSProperties}
            ></div>
          </div>
        </div>

        <div className={styles.detailCard}>
          <p className={styles.detailLabel}>Destino</p>
          <h3 className={styles.detailValue}>{data.destination}</h3>
          
          <div className={styles.progressBarBg}>
            <div 
              className={`${styles.progressBarFill} ${styles.green}`} 
              style={{ '--progress-width': isDelivered ? '100%' : '50%' } as React.CSSProperties}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className={styles.footer}>
        <div className={styles.updateInfo}>
          <AiOutlineInfoCircle size={20} />
          <span>Última actualización: 06/01/2026</span>
        </div>
        
        <button 
          onClick={onClose}
          className={styles.actionButton}
        >
          Ver más detalle
        </button>
      </div>
    </div>
  );
};

export default TrackingResult;
