
import React, { useState } from 'react';
import styles from './staredMessage.module.scss'
import { FaSearch, FaRegStar, FaLock, FaWhatsapp } from "react-icons/fa";
import { MdOutlineMoreVert } from "react-icons/md";

// --- MOCK DATA for Starred Messages ---
const mockStarredMessages = [
    // Note: IDs are unique now for better React performance
    { 
        id: 1, 
        contact: "Rk", 
        date: "04-10-2025", 
        message: "ya i will come bro", 
        chatId: 101 
    },
    { 
        id: 2, 
        contact: "rushi", 
        date: "07-01-2024", 
        message: "thanks ra", 
        chatId: 102 
    },
    { 
        id: 3, 
        contact: "mani", 
        date: "07-01-2024", 
        message: "Image", 
        chatId: 103 
    },
    { 
        id: 4,
        contact: "ballari bro", 
        date: "07-01-2024", 
        message: "bhayya nenu vastha", 
        chatId:  104
    },
    { 
        id: 5,
        contact: "mukeshh", 
        date: "07-01-2024", 
        message: "sure thathaji", 
        chatId:  105
    },
];

// --- Helper Component: Starred Message Item ---
const StarredItem = ({ message, isSelected, onClick }) => {
    return (
        <div 
            className={`${styles.starredItem} ${isSelected ? styles.selected : ''}`}
            onClick={() => onClick(message)}
        >
            <div className={styles.itemDetails}>
                <p className={styles.contactName}>{message.contact}</p>
                <p className={styles.messageContent}>{message.message}</p>
            </div>
            <p className={styles.messageDate}>{message.date}</p>
        </div>
    );
};

// --- MAIN STARRED MESSAGE COMPONENT ---
function StaredMessage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMessage, setSelectedMessage] = useState(null);

    const filteredMessages = mockStarredMessages.filter(msg =>
        msg.contact.toLowerCase().includes(searchTerm.toLowerCase()) || 
        msg.message.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // --- Right Panel Content Logic ---
    const RightPanelContent = () => {
        // Empty State when no message is selected
        if (!selectedMessage) {
            return (
                <div className={styles.emptyContainer}>
                    <FaRegStar className={styles.starIcon} />
                    <h2>Starred Messages</h2>
                    <p>Star messages you want to easily find later. They'll be organized here.</p>
                    <div className={styles.encryptionInfo}>
                        <FaLock className={styles.lockIconSmall} />
                        <p>End-to-end encrypted</p>
                    </div>
                </div>
            );
        }

        // --- Message Details View (Simplified Placeholder) ---
        return (
            <div className={styles.messageDetailContainer}>
                {/* Simplified Header */}
                <header className={styles.detailHeader}>
                    <h3>Starred Message Details</h3>
                    <MdOutlineMoreVert className={styles.detailIcon} />
                </header>
                
                {/* Placeholder Message View */}
                <div className={styles.messageContentArea}>
                    <p className={styles.sourceChat}>From: **{selectedMessage.contact}**</p>
                    <div className={styles.messageBubble}>
                        <p>{selectedMessage.message}</p>
                        <span className={styles.timestamp}>{selectedMessage.date}</span>
                    </div>
                    <p className={styles.instruction}>*In a full app, the chat history would display here, centered on this message.*</p>
                </div>
            </div>
        );
    };

    // --- Main Render (Two Panels) ---
    return (
        <div className={styles.staredPage}>
            
            {/* 1. Left Panel: Starred Message List */}
            <div className={styles.staredListPanel}>
                
                {/* Header/Title */}
                <header className={styles.listHeader}>
                    <h1 className={styles.listTitle}>Starred messages</h1>
                </header>

                {/* Search Bar */}
                <div className={styles.searchContainer}>
                    <div className={styles.searchInputWrapper}>
                        <FaSearch className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search starred messages"
                            className={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Starred Messages Scroll */}
                <div className={styles.messageListScroll}>
                    <div className={styles.sectionHeader}>Messages</div> {/* Section label from screenshot */}
                    {filteredMessages.length > 0 ? (
                        filteredMessages.map(msg => (
                            <StarredItem 
                                key={msg.id} 
                                message={msg} 
                                isSelected={selectedMessage && selectedMessage.id === msg.id}
                                onClick={setSelectedMessage}
                            />
                        ))
                    ) : (
                        <p className={styles.noResults}>No starred messages found.</p>
                    )}
                </div>
            </div>
            
            {/* 2. Right Panel: Details/Empty Panel */}
            <div className={styles.staredPanel}>
                <RightPanelContent />
            </div>
        </div>
    );
}

export default StaredMessage;