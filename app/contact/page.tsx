import React from 'react';
import { AiOutlineMail, AiOutlinePhone, AiOutlineEnvironment } from 'react-icons/ai';
import styles from '../../styles/Contact.module.css';
import ContactForm from '../../components/ContactForm';

const Contact = () => {
  return (
    <div className={styles.contactContainer}>
      <div className={styles.headingWrapper}>
        <h1 className={styles.heading}>Contáctanos</h1>
        <p className={styles.subHeading}>
          Visítanos en nuestra tienda o escríbenos.
        </p>
      </div>

      <div className={styles.contentGrid}>
        {/* Left Column: Details + Form */}
        <div className={styles.leftColumn}>
          
          {/* 1. Contact Info Card */}
          <div className={styles.infoCard}>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <AiOutlineEnvironment />
              </div>
              <div className={styles.infoContent}>
                <h3>Dirección</h3>
                <p>Cra 59 #130-43, Local 2</p>
                <p>Ciudad Jardín Norte, Bogotá</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <AiOutlinePhone />
              </div>
              <div className={styles.infoContent}>
                <h3>Teléfono</h3>
                <a href="tel:+573155894782">
                  +57 315 589 4782
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <AiOutlineMail />
              </div>
              <div className={styles.infoContent}>
                <h3>Email</h3>
                <a href="mailto:videcol01@gmail.com">
                  videcol01@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* 2. Form Card */}
          <div className={styles.formCard}>
            <ContactForm />
          </div>

        </div>

        {/* Right Column: Map */}
        <div className={styles.mapWrapper}>
          <iframe 
            src="https://maps.google.com/maps?width=100%25&height=600&hl=es&q=Cra%2059%20%23130-43%2C%20Suba%2C%20Bogot%C3%A1%2C%20Colombia&t=&z=14&ie=UTF8&iwloc=B&output=embed"
            className={styles.mapFrame}
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer"
            title="Ubicación VIDECOL"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
