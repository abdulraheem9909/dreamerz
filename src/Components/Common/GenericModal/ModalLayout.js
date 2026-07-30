import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import styles from "./ModalLayout.module.scss";
import crossImage from "../../../Assets/Images/crossIcon.svg";

const ModalLayout = ({ children, isOpen, toggle, cross = true }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "0px";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    };
  }, [isOpen]);

  return (
    <Modal
      ariaHideApp={false}
      isOpen={isOpen}
      onRequestClose={toggle}
      contentLabel="Dreamerz Modal"
      className={styles.modal}
      overlayClassName={styles.modalOverlay}
      shouldCloseOnOverlayClick={false}
    >
      {/* Modal Content Here */}
      <div className={styles.modalWrapper}>
        <div className={styles.modalContent}>
          <div className={styles.header}>
            <div className={styles.close} onClick={toggle}>
              {cross && <img src={crossImage} alt="close" />}
            </div>
          </div>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </Modal>
  );
};

export default ModalLayout;
