import React from 'react';
import { AiOutlineGlobal, AiOutlineHeart, AiOutlineExperiment } from 'react-icons/ai';
import styles from '../../styles/About.module.css';

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Naturaleza y Tecnología en Armonía</h1>
          <p className={styles.subtitle}>
            En VIDECOL, vendemos productos que no solo mejoran tu vida, sino que protegen el futuro de nuestro planeta.
          </p>
        </div>
      </div>

      {/* Mission Cards */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Nuestra Misión Verde</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <AiOutlineGlobal />
            </div>
            <h3 className={styles.cardTitle}>Impacto Global</h3>
            <p className={styles.cardText}>
              Cada producto que vendemos está diseñado para reducir la huella de carbono. Apostamos por materiales biodegradables y procesos de fabricación limpios.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <AiOutlineHeart />
            </div>
            <h3 className={styles.cardTitle}>Amor por la Naturaleza</h3>
            <p className={styles.cardText}>
              Creemos que el comercio puede ser una fuerza para el bien. Parte de nuestras ganancias se destina a iniciativas de reforestación y conservación de agua.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <AiOutlineExperiment />
            </div>
            <h3 className={styles.cardTitle}>Innovación Sostenible</h3>
            <p className={styles.cardText}>
              Buscamos constantemente nuevas tecnologías que nos permitan ofrecerte lo mejor sin comprometer los recursos de las futuras generaciones.
            </p>
          </div>
        </div>
      </div>

      {/* Story Section 1 */}
      <div className={styles.section}>
        <div className={styles.splitSection}>
          <div className={styles.splitImage}>
            <img 
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80" 
              alt="Bosque verde y luz solar" 
            />
          </div>
          <div className={styles.splitContent}>
            <h2 className={styles.sectionTitle} style={{textAlign: 'left', margin: '0 0 20px'}}>
              Más que una Tienda
            </h2>
            <p style={{fontSize: '1.1rem', lineHeight: '1.8', color: '#5f5f5f'}}>
              VIDECOL nació de una idea simple: <strong>el consumo responsable no debería ser un sacrificio</strong>. 
              Vemos un mundo donde cada compra es un voto por un futuro más verde.
              <br /><br />
              Nuestros productos ecológicos son seleccionados rigurosamente para asegurar que cumplan con los más altos estándares de sostenibilidad. Desde la materia prima hasta el empaque, cuidamos cada detalle para minimizar el desperdicio y maximizar la vida útil.
            </p>
          </div>
        </div>
      </div>

      {/* Story Section 2 (Reversed) */}
      <div className={styles.section} style={{background: '#f9fdf9', borderRadius: '30px', padding: '60px'}}>
        <div className={styles.splitSection} style={{flexDirection: 'row-reverse'}}>
          <div className={styles.splitImage}>
            <img 
              src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2674&q=80" 
              alt="Bosque natural preservación" 
            />
          </div>
          <div className={styles.splitContent}>
            <h2 className={styles.sectionTitle} style={{textAlign: 'left', margin: '0 0 20px'}}>
              Preservación Activa
            </h2>
            <p style={{fontSize: '1.1rem', lineHeight: '1.8', color: '#5f5f5f'}}>
              No solo vendemos productos; promovemos un estilo de vida. Creemos firmemente que la tecnología y la naturaleza pueden coexistir. 
              <br /><br />
              Al elegir VIDECOL, te unes a una comunidad consciente que valora la pureza del agua, la frescura del aire y la biodiversidad de nuestros bosques. Juntos, estamos construyendo un legado de respeto y preservación.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;
