
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaUserCircle, FaStar, FaArchive, FaBars } from "react-icons/fa";
import { MdCall, MdChat, MdSettings } from "react-icons/md";
import MotionPhotosAutoIcon from "@mui/icons-material/MotionPhotosAuto";
import styles from "./sidenav.module.scss";
import profile from "../assets/profile.jpg"

function Sidenav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
  
    <div className={`${styles.hero} ${isOpen ? styles.open : ""}`}>
      {/* ===== Hamburger Button ===== */}
      <div className={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </div><span>menu</span>

      {/* ===== Navigation Icons ===== */}
      <ul className={styles.junior}>
        <div className={styles.sub1}>
          <li>
            <NavLink to="/chats"className={({ isActive }) => (isActive ? styles.active : "")}>
              <MdChat />{isOpen && <span>Chats</span>}</NavLink>
          </li>
          <li>
            <NavLink
              to="/calls"
              className={({ isActive }) => (isActive ? styles.active : "")}>
              <MdCall />{isOpen && <span>Calls</span>} </NavLink>
          </li>
          <li>
            <NavLink to="/status"className={({ isActive }) => (isActive ? styles.active : "")}>
          <MotionPhotosAutoIcon />{isOpen && <span>Status</span>}</NavLink>
          </li>
          <hr/>
        </div>
        

        <div className={styles.sub2}>
          <li>
            <NavLink to="/staredMessages"className={({ isActive }) => (isActive ? styles.active : "")} >
            <FaStar />{isOpen && <span>Starred</span>}</NavLink>
          </li>
          <li>
            <NavLink to="/archivedChats"className={({ isActive }) => (isActive ? styles.active : "")} >
              <FaArchive />{isOpen && <span>Archived</span>} </NavLink>
          </li>
          <hr/>
          <li>
            <NavLink to="/settings"className={({ isActive }) => (isActive ? styles.active : "")}>
          <MdSettings />{isOpen && <span>Settings</span>}</NavLink>
          </li>
          {/* { <li>
            <NavLink to="/profile"className={({ isActive }) => (isActive ? styles.active : "")}>
              <FaUserCircle />{isOpen && <span>Profile</span>}</NavLink>
          </li> } */}
          <li>
  <NavLink
    to="/profile"
    className={({ isActive }) => (isActive ? styles.active : "")}
  >
    <div className={styles.profileIcon}>
      <img
        src={require("../assets/profile.jpg")} // 👈 your image from assets
        alt="Profile"
      />
    </div>
    {isOpen && <span>Profile</span>}
  </NavLink>
</li>
</div>
</ul>
</div>

  );
}
export default Sidenav;








