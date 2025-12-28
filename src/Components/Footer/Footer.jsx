import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <div className={styles.footerMain}>
        <div className={styles.footerColumn}>
          <h1 className={styles.columnTitle}>LOCATION</h1>
          <p className={styles.columnText}>2215 John Daniel Drive</p>
          <p className={styles.columnText}>Clark, MO 65243</p>
        </div>
        <div className={styles.footerColumn}>
          <h1 className={styles.columnTitle}>AROUND THE WEB</h1>
          <div className={styles.socialIcons}>
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-solid fa-globe"></i>
          </div>
        </div>
        <div className={styles.footerColumn}>
          <h1 className={styles.columnTitle}>ABOUT FREELANCER</h1>
          <p className={styles.columnText}>
            Freelance is a free to use, licensed Bootstrap theme created by Route
          </p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>Copyright © Your Website 2021</p>
      </div>
    </>
  );
}