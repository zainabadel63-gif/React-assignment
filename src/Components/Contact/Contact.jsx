import React from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  return <>
    <div className={styles.contactContainer}>
      <div className={styles.contactHeader}>
        <h1 className={styles.contactTitle}>
          CONTACT SECTION
        </h1>
        <i className={`fa-solid fa-star ${styles.starIcon}`}></i>
      </div>
      <div className={styles.contactForm}>
        <input 
          type="text" 
          placeholder='userName' 
          className={styles.formInput}
        />
        <input 
          type="text" 
          placeholder='userAge' 
          className={styles.formInput}
        />
        <input 
          type="text" 
          placeholder='userEmail' 
          className={styles.formInput}
        />
        <input 
          type="text" 
          placeholder='userPassword' 
          className={styles.formInput}
        />
        <button className={styles.submitButton}>
          send Message
        </button>
      </div>
    </div>
  </>
}