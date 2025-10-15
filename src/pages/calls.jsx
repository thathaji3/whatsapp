
import React, { useState } from "react";
import styles from "./calls.module.scss";
import { FaPhoneAlt, FaVideo, FaArrowAltCircleDown, FaSearch, FaArrowDown, FaArrowUp } from "react-icons/fa";

// Dummy data structure (kept the same)
const initialCalls = [
    {
        id: 1, name: "Akka", time: "Today, 10:30 AM", type: "voice", incoming: true, profile: "https://i.pravatar.cc/100?img=5",
    },
    {
        id: 2, name: "Mahesh", time: "Yesterday, 8:15 PM", type: "voice", incoming: false, profile: "https://i.pravatar.cc/100?img=16",
    },
    {
        id: 3, name: "Ganesh", time: "Yesterday, 8:15 PM", type: "video", incoming: false, profile: "https://i.pravatar.cc/100?img=12",
    },
    {
        id: 4, name: "Suresh", time: "Yesterday, 8:15 PM", type: "voice", incoming: false, profile: "https://i.pravatar.cc/100?img=13",
    },
    {
        id: 5, name: "Mukesh", time: "Yesterday, 8:15 PM", type: "voice", incoming: false, profile: "https://i.pravatar.cc/100?img=14",
    },
    {
        id: 6, name: "Priya", time: "Yesterday, 2:05 PM", type: "video", incoming: true, profile: "https://i.pravatar.cc/100?img=10",
    },
];

function Calls() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCall, setSelectedCall] = useState(null);

    // 1. Filtering Logic
    const filteredCalls = initialCalls.filter(call =>
        call.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper function to render the call type and status icon
    const CallStatusIcon = ({ call }) => {
        const IconComponent = call.type === "voice" ? FaPhoneAlt : FaVideo;
        const arrow = call.incoming ? <FaArrowDown className={styles.incoming} /> : <FaArrowUp className={styles.outgoing} />;

        return (
            <div className={styles.statusIcons}>
                {arrow}
                <IconComponent className={styles.callTypeIcon} />
            </div>
        );
    };

    // Helper component for Right Pane Content
    const RightPaneContent = () => {
        if (!selectedCall) {
            return (
                <div className={styles.emptyState}>
                    <FaArrowAltCircleDown size={50} color="#25D366" />
                    <h3>Select a call to view details</h3>
                    <p>Call details will appear here.</p>
                </div>
            );
        }

        const CallIcon = selectedCall.type === "voice" ? FaPhoneAlt : FaVideo;

        return (
            <div className={styles.detailsContent}>
                <img src={selectedCall.profile} alt={selectedCall.name} className={styles.detailAvatar} />
                <h2>{selectedCall.name}</h2>
                <p>Call Time: {selectedCall.time}</p>
                <p>Type: {selectedCall.type.charAt(0).toUpperCase() + selectedCall.type.slice(1)} Call</p>
                <p>Status: {selectedCall.incoming ? 'Incoming' : 'Outgoing'}</p>
                
                <button className={styles.callNowButton}>
                    <CallIcon /> 
                    {selectedCall.type === "voice" ? 'Call Now' : 'Video Call'}
                </button>
            </div>
        );
    };

    return (
        <div className={styles.window}>
            {/* ===== Left Section (Call List Pane) ===== */}
            <div className={styles.leftPane}>
                <div className={styles.header}>
                    <h2>Calls</h2>
                </div>

                {/* Updated Search Bar */}
                <div className={styles.searchContainer}>
                    <div className={styles.searchBar}>
                        <FaSearch className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search or start a new call"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Call List */}
                <div className={styles.callList}>
                    {filteredCalls.length > 0 ? (
                        filteredCalls.map((call) => (
                            // 2. Click Handler to set selectedCall
                            <div 
                                key={call.id} 
                                className={`${styles.callItem} ${selectedCall && selectedCall.id === call.id ? styles.activeCall : ''}`}
                                onClick={() => setSelectedCall(call)}
                            >
                                <img src={call.profile} alt={call.name} className={styles.avatar} />
                                <div className={styles.callInfo}>
                                    <span className={styles.name}>{call.name}</span>
                                    <span className={styles.time}>{call.time}</span>
                                </div>
                                {/* Added CallStatusIcon component for cleaner look */}
                                <CallStatusIcon call={call} /> 
                            </div>
                        ))
                    ) : (
                        <p className={styles.noResults}>No calls found for "{searchTerm}"</p>
                    )}
                </div>
            </div>

            {/* ===== Right Section (Call Details Pane) ===== */}
            <div className={styles.rightPane}>
                <RightPaneContent />
            </div>
        </div>
    );
}

export default Calls;