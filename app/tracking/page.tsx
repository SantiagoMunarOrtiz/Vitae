'use client';

import React, { useState } from 'react';
import { AiOutlineSearch, AiOutlineCar } from 'react-icons/ai';
import toast from 'react-hot-toast';
import styles from '../../styles/Tracking.module.css';
import TrackingResult from '../../components/TrackingResult';

const Tracking = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [trackingData, setTrackingData] = useState<any>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!trackingNumber.trim()) {
      toast.error('Por favor ingresa tu número de guía');
      return;
    }

    setLoading(true);
    setTrackingData(null);

    // Simulate API Fetch
    setTimeout(() => {
      setLoading(false);
      
      // Mock Logic for Demo - Specific Guide from Screenshot
      if (trackingNumber === '700180506581') {
        setTrackingData({
          guide: '700180506581',
          status: 'Recibimos tú envío',
          date: '07/01/2026',
          origin: 'BOGOTA / CUNDINAMARCA',
          destination: 'BOGOTA / CUNDINAMARCA',
          history: []
        });
        toast.success('Guía encontrada con éxito');
      } else {
        // Fallback for unknown guides
        toast.error('Guía no encontrada en el sistema demo. Intenta con 700180506581');
      }
    }, 2000);
  };

  return (
    <div className={styles.trackingContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.truckWrapper}>
          <AiOutlineCar />
        </div>
        
        <h1 className={styles.title}>Rastrear Pedido</h1>
        <p className={styles.subtitle}>
          Ingresa tu número de guía de <strong>Interrapidisimo</strong> para ver el estado en tiempo real.
        </p>

        <form onSubmit={handleTrack}>
          <div className={styles.inputGroup}>
            <AiOutlineSearch className={styles.inputIcon} />
            <input 
              type="text" 
              placeholder="Número de Guía (Ej: 700180506581)"
              className={styles.input}
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.trackButton} disabled={loading}>
            {loading ? 'Buscando...' : 'Rastrear Ahora'}
            {!loading && <AiOutlineCar />}
          </button>
        </form>

        <div className={styles.timeline}>
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className={`${styles.dot} ${loading ? styles.active : ''}`} style={{ animationDelay: `${item * 0.1}s` }}></div>
          ))}
        </div>
      </div>

      {/* Direct Display Result */}
      {trackingData && (
        <TrackingResult 
          data={trackingData} 
          onClose={() => setTrackingData(null)}
        />
      )}
    </div>
  );
};

export default Tracking;
