import React, { useRef, useState } from "react";
import img1 from "../../assets/poert1.png";
import img2 from "../../assets/port2.png";
import img3 from "../../assets/port3.png";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const [Toggel, setToggel] = useState(false);
  const [Imajes, setImajes] = useState([img1, img2, img3, img1, img2, img3]);
  const currImage = useRef();
  const changeImage = useRef();

  function myImage(index, imge) {
    currImage.current.setAttribute("src", imge);
  }

  function disApper(e) {
    if (e.target.id === "hey") {
      setToggel(false);
    }
  }

  function apper() {
    if (Toggel) {
      setToggel(false);
    } else {
      setToggel(true);
    }
    return Toggel;
  }

  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>PORTFOLIO COMPONENT</h1>
          <i className={`fa-solid fa-star ${styles.starIcon}`}></i>
        </div>
        <div className={styles.grid}>
          {Imajes.map((imge, index) => {
            return (
              <div
                onClick={() => {
                  myImage(index, imge);
                }}
                key={index}
                className={styles.gridItem}
              >
                <div
                  onClick={() => {
                    apper();
                  }}
                  className={styles.imageContainer}
                >
                  <img
                    className={styles.image}
                    src={imge}
                    alt="portfolio"
                    ref={changeImage}
                  />
                  <div className={styles.overlay}>
                    <i className={`fa-solid fa-plus ${styles.plusIcon}`}></i>
                  </div>
                </div>
              </div>
            );
          })}
          <div
            id="hey"
            onClick={(e) => {
              disApper(e);
            }}
            className={`${styles.modal} ${
              Toggel ? styles.modalVisible : styles.modalHidden
            }`}
          >
            <div className={styles.modalContent}>
              <img
                ref={currImage}
                src={img1}
                alt=""
                className={styles.modalImage}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
