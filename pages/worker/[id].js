import React from 'react';
import Head from 'next/head';
import { getEmployeeById, employees } from '../../lib/employees';
import { QRCodeSVG } from 'qrcode.react';
import { AiOutlineCheckCircle, AiOutlineMail, AiOutlineEnvironment, AiOutlineCalendar, AiOutlineSafetyCertificate, AiOutlineWallet } from 'react-icons/ai';
import styles from '../../styles/Worker.module.css';

const WorkerVerification = ({ worker }) => {
  if (!worker) {
    return (
      <div className={styles.container}>
        <h1 style={{ color: 'red', fontSize: '2rem' }}>Certificado no encontrado</h1>
      </div>
    );
  }

  // URL para el código QR
  const baseUrl = 'https://videcol.com';
  const verificationUrl = `${baseUrl}/worker/${worker.id}`;

  return (
    <div className={styles.container}>
      <Head>
        <title>Certificado de Verificación | VIDECOL</title>
      </Head>

      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.headerIcon}>
            <AiOutlineSafetyCertificate size={35} color="#4ade80" />
          </div>
          <h1>Certificado Oficial de Verificación</h1>
          <p>Este documento valida la información profesional y trayectoria del trabajador dentro de nuestra organización.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.topSection}>
            <div className={styles.infoSection}>
              <div className={styles.nameRow}>
                <h2 className={styles.name}>{worker.name}</h2>
                <AiOutlineCheckCircle className={styles.verifiedBadge} title="Verificado Oficialmente" />
              </div>
              {worker.idDocument && (
                <p style={{ color: '#4b5563', fontSize: '1.1rem', marginBottom: '10px' }}>
                  Identificación: <strong>{worker.idDocument}</strong>
                </p>
              )}
              <h3 className={styles.role}>{worker.role}</h3>
              
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Empresa</span>
                  <span className={styles.detailValue}>{worker.company}</span>
                </div>
                {worker.nit && (
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>NIT</span>
                    <span className={styles.detailValue}>{worker.nit}</span>
                  </div>
                )}
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Contrato</span>
                  <span className={styles.detailValue}>{worker.type}</span>
                </div>
                <div className={styles.detailItem} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <AiOutlineCalendar style={{ color: '#6b7280', marginRight: '8px', fontSize: '1.2rem' }} />
                  <div>
                    <span className={styles.detailLabel} style={{ display: 'block' }}>Tiempo en el cargo</span>
                    <span className={styles.detailValue}>{worker.dates}</span>
                  </div>
                </div>
                {worker.salary && (
                  <div className={styles.detailItem} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <AiOutlineWallet style={{ color: '#6b7280', marginRight: '8px', fontSize: '1.2rem' }} />
                    <div>
                      <span className={styles.detailLabel} style={{ display: 'block' }}>Honorarios</span>
                      <span className={styles.detailValue}>{worker.salary}</span>
                    </div>
                  </div>
                )}
                <div className={styles.detailItem} style={{ flexDirection: 'row', alignItems: 'center', gridColumn: '1 / -1' }}>
                  <AiOutlineEnvironment style={{ color: '#6b7280', marginRight: '8px', fontSize: '1.2rem' }} />
                  <div>
                    <span className={styles.detailLabel} style={{ display: 'block' }}>Ubicación</span>
                    <span className={styles.detailValue}>{worker.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.qrSection}>
              <span className={styles.qrLabel}>Código de Validación</span>
              <div className={styles.qrBox}>
                <QRCodeSVG value={verificationUrl} size={130} level="H" includeMargin={true} />
              </div>
              <span className={styles.qrHint}>Escanea para verificar la autenticidad</span>
            </div>
          </div>

          <div className={styles.descriptionSection}>
            <h3>Perfil Profesional y Experiencia</h3>
            {worker.description.split('\n').map((paragraph, index) => {
              const text = paragraph.trim();
              if (!text) return null;
              
              if (text.startsWith('•')) {
                return (
                  <div key={index} className={styles.bulletItem}>
                    <span className={styles.bulletPoint}>•</span>
                    <span className={styles.bulletText}>{text.substring(1).trim()}</span>
                  </div>
                );
              }
              if (text.startsWith('**') && text.endsWith('**')) {
                return <h4 key={index} style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', marginBottom: '15px', color: '#111' }}>{text.replace(/\*\*/g, '')}</h4>;
              }
              return <p key={index} className={styles.descText}>{text}</p>;
            })}
          </div>

          <div className={styles.skillsSection}>
            <h3>Aptitudes y Herramientas Destacadas</h3>
            <div className={styles.skillsBox}>
              {worker.skills}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.contactInfo}>
            <AiOutlineMail size={22} color="#324d67" />
            <span>Para cualquier duda, comuníquese al correo: <strong>videcol01@gmail.com</strong></span>
          </div>
          <div className={styles.officialBadge}>
            Documento Oficial VIDECOL
          </div>
        </div>
      </div>
    </div>
  );
};

export async function getStaticPaths() {
  const paths = employees.map((emp) => ({
    params: { id: emp.id },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const worker = getEmployeeById(params.id);

  return {
    props: {
      worker: worker || null,
    },
  };
}

export default WorkerVerification;
