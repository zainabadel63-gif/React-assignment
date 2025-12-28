import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <>
      <div className={styles.aboutContainer}>
        <h1 className={styles.aboutTitle}>
          ABOUT COMPONENT
        </h1>
        <i className={`fa-solid fa-star ${styles.starIcon}`}></i>
        <div className={styles.contentWrapper}>
          <p className={styles.aboutText}>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
          <p className={styles.aboutText}>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>
      </div>
    </>
  );
}