import React, { useState } from "react";
import styles from "./settings.module.scss";

const menuItems = [
  { name: "General", icon: "🌍" },
  { name: "Account", icon: "👤" },
  { name: "Chats", icon: "💬" },
  { name: "Notifications", icon: "🔔" },
  { name: "Storage", icon: "💾" },
  { name: "Help", icon: "❓" },
  { name: "Profile", icon: "🖼️" },
];

function SettingsPage({ onClose }) {
  const [activeTab, setActiveTab] = useState("General");

  const renderPanel = () => {
    switch (activeTab) {
      case "General":
        return (
          <div className={styles.panel}>
            <h2>General</h2>
            <div className={styles.option}>
              <span>Start WhatsApp at login</span>
              <label className={styles.switch}>
                <input type="checkbox" />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.option}>
              <span>Language</span>
              <select>
                <option>System default</option>
                <option>English</option>
                <option>Telugu</option>
              </select>
            </div>
            <div className={styles.option}>
              <span>Replace text with emoji</span>
              <label className={styles.switch}>
                <input type="checkbox" defaultChecked />
                <span className={styles.slider}></span>
              </label>
            </div>
          </div>
        );

      case "Account":
        return <div className={styles.panel}><h2>Account</h2><p>Privacy and security settings.</p></div>;

      case "Chats":
        return <div className={styles.panel}><h2>Chats</h2><p>Chat wallpaper, backup, and history options.</p></div>;

      case "Notifications":
        return <div className={styles.panel}><h2>Notifications</h2><p>Manage sound and desktop alerts.</p></div>;

      case "Storage":
        return <div className={styles.panel}><h2>Storage</h2><p>Storage management and media auto-download.</p></div>;

      case "Help":
        return <div className={styles.panel}><h2>Help</h2><p>FAQs, contact support, and app info.</p></div>;

      case "Profile":
        return (
          <div className={styles.panel}>
            <h2>Profile</h2>
            <div className={styles.profileCard}>
              <div className={styles.profilePic}></div>
              <div>
                <label>Name</label>
                <input type="text" defaultValue="Thathaji" />
              </div>
              <div>
                <label>About</label>
                <input type="text" defaultValue="Busy" />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <aside className={styles.sidebar}>
          {menuItems.map((item) => (
            <div
              key={item.name}
              className={`${styles.menuItem} ${activeTab === item.name ? styles.active : ""}`}
              onClick={() => setActiveTab(item.name)}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </aside>

        <section className={styles.mainPanel}>{renderPanel()}</section>
      </div>

      <div className={styles.closeArea} onClick={onClose}></div>
    </div>
  );
}
export default SettingsPage;




