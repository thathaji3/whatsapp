
import React from 'react';
import styles from "./status.module.scss";
import { MdOutlineLock, MdOutlineMoreVert, MdSearch } from "react-icons/md";

// --- REALISTIC MOCK DATA for Status Updates ---
const mockStatusUpdates = [
    { type: 'my_status', name: "My status", time: "No updates", avatar: { url: null, content: 'MS', color: '#00a884' } },
    { type: 'header', content: 'Recent updates' },
    { name: "junior ntr", time: "Today, 14:41", isViewed: false, avatar: { url: null, content: 'KB', color: '#ff6666' } },
    { name: "Veerababu Adi", time: "Today, 13:38", isViewed: false, avatar: { url: null, content: 'VA', color: '#53bdeb' } },
    { name: "ammoji attha", time: "Today, 14:49", isViewed: false, avatar: { url: null, content: 'AN', color: '#00a884' } },
    { name: "rohit sharma", time: "Today, 13:41", isViewed: false, avatar: { url: null, content: 'CV', color: '#808080' } },
    { type: 'header', content: 'Viewed updates' },
    { name: "Ashok naidu", time: "Yesterday, 20:31", isViewed: true, avatar: { url: null, content: 'AB', color: '#ffa500' } },
    { name: "shreyas iyer", time: "Today, 09:51", isViewed: true, avatar: { url: null, content: 'VR', color: '#6a0dad' } },
    { name: "venkata laksmi", time: "Yesterday, 18:54", isViewed: true, avatar: { url: null, content: 'SK', color: '#00a884' } },
    { name: "Uma", time: "Today, 09:08", isViewed: true, avatar: { url: null, content: 'UM', color: '#ff6666' } },
];

// --- Helper Component: Status Item ---
const StatusItem = ({ status }) => {
    // Determine the border class based on whether the status has been viewed
    const borderClass = status.isViewed === false ? styles.unviewedRing : styles.viewedRing;
    
    // For 'My Status', the avatar needs a distinct plus icon (handled via CSS and a wrapper)
    const isMyStatus = status.type === 'my_status';
    
    return (
        <div className={styles.statusItem}>
            <div className={`${styles.avatarWrapper} ${status.isViewed !== undefined ? borderClass : ''}`}>
                 {/* This inner div is for the placeholder letter avatar */}
                <div className={styles.avatar} style={{ backgroundColor: status.avatar.color }}>
                    {status.avatar.content}
                </div>
                {isMyStatus && <span className={styles.addIcon}>+</span>}
            </div>

            <div className={styles.statusDetails}>
                <p className={styles.statusName}>{status.name}</p>
                <p className={styles.statusTime}>{status.time}</p>
            </div>
        </div>
    );
};


// --- MAIN STATUS COMPONENT ---
function Status() {
    
    // Separate updates into sections for clearer rendering
    const myStatus = mockStatusUpdates.find(s => s.type === 'my_status');
    const recentUpdates = mockStatusUpdates.filter(s => s.type === undefined && s.isViewed === false);
    const viewedUpdates = mockStatusUpdates.filter(s => s.isViewed === true);

    return (
        // Main Container for the entire Status UI (Left list + Right window)
        <div className={styles.statusPage}>
            
            {/* 1. Left Panel: Status List (Status) */}
            <div className={styles.statusListPanel}>
                
                {/* Header for Status List */}
                <header className={styles.listHeader}>
                    <h1 className={styles.listTitle}>Status</h1>
                    <div className={styles.listActions}>
                        <MdOutlineMoreVert className={styles.listIcon} />
                    </div>
                </header>

                {/* My Status (Always appears first) */}
                {myStatus && <StatusItem status={myStatus} />}

                {/* Recent Updates Section */}
                {recentUpdates.length > 0 && (
                    <div className={styles.sectionHeader}>
                        Recent updates
                    </div>
                )}
                <div className={styles.statusListScroll}>
                    {recentUpdates.map((status, index) => (
                        <StatusItem key={index} status={status} />
                    ))}
                </div>

                {/* Viewed Updates Section */}
                {viewedUpdates.length > 0 && (
                    <div className={styles.sectionHeader}>
                        Viewed updates
                    </div>
                )}
                <div className={styles.statusListScroll}>
                    {viewedUpdates.map((status, index) => (
                        <StatusItem key={index} status={status} />
                    ))}
                </div>

                {/* Status Footer/Privacy Notice */}
                <footer className={styles.statusFooter}>
                    <MdOutlineLock className={styles.lockIcon} />
                    <p>Your status updates are end-to-end encrypted</p>
                </footer>
            </div>
            
            {/* 2. Right Panel: Status Side (Side Panel) */}
            <div className={styles.statusSidePanel}>
                <div className={styles.emptyContainer}>
                    <MdSearch className={styles.searchIcon} />
                    <p>Click on a contact to view their status updates</p>
                    <div className={styles.encryptionInfo}>
                         <MdOutlineLock className={styles.lockIconSmall} />
                         <p>Status updates are end-to-end encrypted</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Status;