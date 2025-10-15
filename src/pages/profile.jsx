
import React from "react";
import styles from "./profile.module.scss";
import { FaPen } from "react-icons/fa"; 
import profilePic from "../assets/profile.jpg"
function ProfilePage() {
  return (
    <div className={styles.container}>
      {/* Profile Picture */}
      <div className={styles.profileHeader}>
        <div className={styles.profilePicWrapper}>
          <img
            src={profilePic}
            alt="Profile"
            className={styles.profilePic}
          />
          <div className={styles.overlay}>
            <FaPen className={styles.cameraIcon} />
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className={styles.details}>
        <div className={styles.section}>
          <label>Name</label>
          <div className={styles.editable}>
            <span>Thathaji Kotari</span>
            <FaPen className={styles.icon} />
          </div>
        </div>

        <div className={styles.section}>
          <label>About</label>
          <div className={styles.editable}>
            <span>🕉️</span>
            <FaPen className={styles.icon} />
          </div>
        </div>

        <div className={styles.section}>
          <label>Phone number</label>
          <span className={styles.phone}>+91 6302 097 047</span>
        </div>

        <button className={styles.logout}>Log out</button>
        <p className={styles.note}>
          Chat history on this computer will be cleared when you log out.
        </p>
      </div>
    </div>
  );
}
export default ProfilePage;


