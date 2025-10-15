
import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { MdMinimize } from 'react-icons/md';
import { BsSquare } from 'react-icons/bs';
import CloseIcon from '@mui/icons-material/Close';
import styles from "./header.module.scss";

function Header() {
  const [isMaximized, setIsMaximized] = useState(false);

  // Handlers for actions
  const handleMinimize = () => {
    document.body.style.display = "none"; // simulate minimize
    setTimeout(() => {
      alert("This is a static UI — minimize action simulated.");
      document.body.style.display = "block";
    }, 800);
  };

  const handleMaximize = () => {
    if (!isMaximized) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsMaximized(!isMaximized);
  };

  const handleClose = () => {
    const confirmClose = window.confirm("Do you want to close this window?");
    if (confirmClose) {
      window.open('', '_self');
      window.close();
    }
  };

  return (
    <div className={styles.main}>
      <div className={styles.whatsapp}>
        <FaWhatsapp size={28} color="#25D366" />
        <p>WhatsApp</p>
      </div>

      <div className={styles.icons}>
        <MdMinimize className={styles.icon} onClick={handleMinimize} title="Minimize" />
        <BsSquare className={styles.icon} onClick={handleMaximize} title="Maximize / Restore" />
        <CloseIcon className={`${styles.icon} ${styles.close}`} onClick={handleClose} title="Close" />
      </div>
    </div>
  );
}
export default Header;



