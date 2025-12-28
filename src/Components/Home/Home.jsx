import React from "react";
import Persone from "../../assets/avataaars.svg";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.imageContainer}>
          <img src={Persone} alt="Person avatar" className={styles.image} />
        </div>
        <h1 className={styles.title}>START FRAMEWORK</h1>
        <i className={`fa-solid fa-star ${styles.starIcon}`}></i>
        <p className={styles.subtitle}>
          Graphic Artist - Web Designer - Illustrator
        </p>
      </div>
    </>
  );
}