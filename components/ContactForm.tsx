'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import styles from '../styles/ContactForm.module.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('¡Mensaje enviado con éxito! Te responderemos pronto.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error('Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.');
      }
    } catch (error) {
      toast.error('Error de conexión. Verifica tu internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h3 className={styles.formTitle}>Envíanos un mensaje</h3>
      
      <div className={styles.inputGroup}>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className={styles.input}
          placeholder=" "
        />
        <label htmlFor="name" className={styles.label}>Nombre Completo</label>
      </div>

      <div className={styles.inputGroup}>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className={styles.input}
          placeholder=" "
        />
        <label htmlFor="email" className={styles.label}>Correo Electrónico</label>
      </div>

      <div className={styles.inputGroup}>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className={styles.textarea}
          placeholder=" "
        ></textarea>
        <label htmlFor="message" className={styles.label}>Mensaje</label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${styles.submitBtn} ${isSubmitting ? styles.loading : ''}`}
      >
        Enviar Mensaje
      </button>
    </form>
  );
};

export default ContactForm;
