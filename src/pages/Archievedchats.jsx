
import React, { useState } from "react";
import styles from "./ArchivedChats.module.scss";
import { FaVolumeMute, FaCheckDouble } from "react-icons/fa";
const ArchivedChats = () => {
  const [archivedChats] = useState([
    {
      id: 1,
      name: "Mahesh",
      message: "Ha😊",
      time: "10:46",
      muted: true,
      unread: 2,
    },
    {
      id: 2,
      name: "Penguin", 
      message: "Okay",
      time: "09:32",
      muted: false,
      unread: 0,
    },
    {
      id: 3,
      name: "Tharun",
      message: "Accepted call on another device 📞",
      time: "Yesterday",
      muted: true,
      unread: 0,
    },
  ]);

  // 🟢 selected chat state
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className={styles.archivedContainer}>
      {/* ========== LEFT SIDE (Chat List) ========== */}
      <div className={styles.archivedPage}>
        <div className={styles.header}>
          <h2>Archived</h2>
        </div>

        <div className={styles.chatList}>
          {archivedChats.map((chat) => (
            <div
              key={chat.id}
              className={`${styles.chatItem} ${
                selectedChat?.id === chat.id ? styles.activeChat : ""
              }`}
              onClick={() => setSelectedChat(chat)} // 👈 on click show details
            >
              <div className={styles.avatar}>
                <img
                  src={`https://i.pravatar.cc/24?img=${chat.id + 5}`}
                  alt={chat.name}
                />
              </div>

              <div className={styles.chatInfo}>
                <div className={styles.topRow}>
                  <span className={styles.name}>{chat.name}</span>
                  <span className={styles.time}>{chat.time}</span>
                </div>

                <div className={styles.bottomRow}>
                  <span className={styles.message}>
                    <FaCheckDouble className={styles.icon} /> {chat.message}
                  </span>

                  <div className={styles.icons}>
                    {chat.muted && <FaVolumeMute className={styles.muteIcon} />}
                    {chat.unread > 0 && (
                      <span className={styles.unreadBadge}>{chat.unread}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== RIGHT SIDE (Chat Detail View) ========== */}
      <div className={styles.chatDetail}>
        {selectedChat ? (
          <>
            <div className={styles.chatHeader}>
              <img
                src={`https://i.pravatar.cc/150?img=${selectedChat.id + 5}`}
                alt={selectedChat.name}
              />
              <h3>{selectedChat.name}</h3>
            </div>

            <div className={styles.chatBody}>
              <p>
                <FaCheckDouble className={styles.icon} />{" "}
                <strong>{selectedChat.name}:</strong> {selectedChat.message}
              </p>
            </div>
          </>
        ) : (
          <div className={styles.placeholder}>
            <p>Select a chat to view messages</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default ArchivedChats;



// import React, { useState } from 'react';
// import styles from "./chats.module.scss";
// import {
//     FaEdit, FaFilter, FaSearch, FaCheckDouble, FaCheck, FaWhatsapp, FaRegSmile 
// } from "react-icons/fa";
// import { 
//     MdOutlineMoreVert, MdSearch, MdAttachFile, MdMic, MdSend
// } from "react-icons/md";

// // --- Mock Data ---
// const initialChats = [
//     { 
//         id: 1, name: "manikanta bro", lastMessage: "Temple", time: "11:46", 
//         isRead: false, count: 5, avatar: { content: 'MP', color: '#00a884' }, 
//         history: [
//             { type: 'received', message: "Hey, I'm at the temple. See you soon bro.", timestamp: "11:45" },
//             { type: 'sent', message: "Got it! Be there in 5 mins.", timestamp: "11:46" }
//         ]
//     },
//     { 
//         id: 2, name: "raja bro", lastMessage: "hii", time: "10:30", 
//         isRead: false, count: 0, avatar: { content: 'PW', color: '#53bdeb' },
//         history: [
//             { type: 'received', message: "hii bro .", timestamp: "10:20" },
//             { type: 'sent', message: "where are you", timestamp: "10:30" }
//         ]
//     },
// { 
//         id: 3, name: "nagencdra", lastMessage: "cheppu ra", time: "10:30", 
//         isRead: true, count: 0, avatar: { content: 'PW', color: '#53bdeb' }, 
//         history: [
//             { type: 'received', message: "yenti", timestamp: "10:20" },
//             { type: 'sent', message: "nuvve cheppu ra", timestamp: "10:30" }
//         ]
//     },
//      { 
//         id: 4, name: "mahesh", lastMessage: "...", time: "10:30", 
//         isRead: true, count: 0, avatar: { content: 'PW', color: '#53bdeb' }, 
//         history: [
//             { type: 'received', message: "where are you ra.", timestamp: "10:20" },
//             { type: 'sent', message: "hii man", timestamp: "10:30" }
//         ]
//     },
//      { 
//         id: 5, name: "amma", lastMessage: "bye", time: "10:30", 
//         isRead: true, count: 0, avatar: { content: 'PW', color: '#53bdeb' }, 
//         history: [
//             { type: 'received', message: "ok jagartha", timestamp: "10:20" },
//             { type: 'sent', message: "ok amma", timestamp: "10:30" }
//         ]
//     },
//      { 
//         id: 6, name: "akka", lastMessage: "bye", time: "10:30", 
//         isRead: true, count: 0, avatar: { content: 'PW', color: '#53bdeb' }, 
//         history: [
//             { type: 'received', message: "bye thammudu", timestamp: "10:20" },
//             { type: 'sent', message: "bye akka", timestamp: "10:30" }
//         ]
//     },
//     { 
//         id: 7, name: "Meta AI", lastMessage: "Image", time: "Yesterday", 
//         isRead: true, count: 0, avatar: { content: 'AI', color: '#ff6666' }, 
//         history: [
//             { type: 'received', message: "I've generated the image you requested.", timestamp: "Yesterday 18:00" },
//             { type: 'sent', message: "Thanks! Looks perfect.", timestamp: "Yesterday 18:05" }
//         ]
//     },
//     { 
//         id: 3, name: "nagendra", lastMessage: "cheppu ra", time: "10:30", 
//         isRead: true, count: 0, avatar: { content: 'PW', color: '#53bdeb' }, 
//         history: [
//             { type: 'received', message: "yenti", timestamp: "10:20" },
//             { type: 'sent', message: "nuvve cheppu ra", timestamp: "10:30" }
//         ] 
//     }
// ];


// // --- Chat Item ---
// const  ArchivedChats= ({ chat, isSelected, onClick }) => {
//     const StatusIcon = chat.isRead ? FaCheckDouble : FaCheck;

//     return (
//         <div 
//             className={`${styles.chatItem} ${isSelected ? styles.selected : ''}`}
//             onClick={() => onClick(chat.id)}
//         >
//             <div className={styles.avatar} style={{ backgroundColor: chat.avatar.color }}>
//                 {chat.avatar.content}
//             </div>

//             <div className={styles.chatDetails}>
//                 <div className={styles.line1}>
//                     <p className={styles.chatName}>{chat.name}</p>
//                     <p className={styles.chatTime}>{chat.time}</p>
//                 </div>
//                 <div className={styles.line2}>
//                     <p className={styles.lastMessage}>
//                         <StatusIcon className={chat.isRead ? styles.readIcon : styles.sentIcon} />
//                         {chat.lastMessage}
//                     </p>
//                     {chat.count > 0 && <span className={styles.unreadCount}>{chat.count}</span>}
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- Message Bubble ---
// const MessageBubble = ({ message }) => {
//     const isSent = message.type === 'sent';
//     return (
//         <div className={`${styles.messageBubble} ${isSent ? styles.sent : styles.received}`}>
//             <p className={styles.messageText}>{message.message}</p>
//             <div className={styles.messageFooter}>
//                 <span className={styles.messageTime}>{message.timestamp}</span>
//                 {isSent && <FaCheckDouble className={styles.readIcon} />}
//             </div>
//         </div>
//     );
// };

// // --- Main Component ---
// function Chats() {
//     const [chats, setChats] = useState(initialChats);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [selectedChatId, setSelectedChatId] = useState(null);
//     const [messageInput, setMessageInput] = useState("");

//     const selectedChat = chats.find(c => c.id === selectedChatId);

//     // Filter chats
//     const filteredChats = chats.filter(chat =>
//         chat.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     // Handle send message
//     const handleSend = () => {
//         if (!messageInput.trim() || !selectedChat) return;

//         const now = new Date();
//         const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

//         const newMessage = {
//             type: 'sent',
//             message: messageInput.trim(),
//             timestamp
//         };

//         const updatedChats = chats.map(chat =>
//             chat.id === selectedChat.id
//                 ? {
//                     ...chat,
//                     lastMessage: messageInput,
//                     time: timestamp,
//                     history: [...chat.history, newMessage]
//                 }
//                 : chat
//         );

//         setChats(updatedChats);
//         setMessageInput("");
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter') handleSend();
//     };

//     return (
//         <div className={styles.whatsappContainer}>
            
//             {/* LEFT PANEL */}
//             <div className={styles.chatListPanel}>
//                 <header className={styles.listHeader}>
//                     <h1 className={styles.listTitle}>Chats</h1>
//                     <div className={styles.listActions}>
//                         <FaEdit className={styles.listIcon} />
//                         <MdOutlineMoreVert className={styles.listIcon} />
//                     </div>
//                 </header>

//                 <div className={styles.searchContainer}>
//                     <div className={styles.searchInputWrapper}>
//                         <FaSearch className={styles.searchIcon} />
//                         <input
//                             type="text"
//                             placeholder="Search or start a new chat"
//                             className={styles.searchInput}
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                         />
//                         <FaFilter className={styles.filterIcon} />
//                     </div>
//                 </div>
//                 <div className={styles.chatListScroll}>
//                     {filteredChats.length > 0 ? (
//                         filteredChats.map(chat => (
//                             <ChatItem 
//                                 key={chat.id} 
//                                 chat={chat}
//                                 isSelected={selectedChatId === chat.id}
//                                 onClick={setSelectedChatId}
//                             />
//                         ))
//                     ) : (
//                         <p className={styles.noResults}>No chats found for "{searchTerm}"</p>
//                     )}
//                 </div>
//             </div>

//             {/* RIGHT PANEL */}
//             <div className={styles.chatDetailsPanel}>
//                 {!selectedChat ? (
//                     <div className={styles.emptyContainer}>
//                         <FaWhatsapp className={styles.whatsappIcon} />
//                         <h2>WhatsApp for Windows</h2>
//                         <p>Send and receive messages without keeping your phone online.</p>
//                     </div>
//                 ) : (
//                     <div className={styles.chatContainer}>
//                         {/* Fixed Header */}
//                         <header className={styles.chatHeader}>
//                             <div className={styles.headerInfo}>
//                                 <div className={styles.avatar} style={{ backgroundColor: selectedChat.avatar.color }}>{selectedChat.avatar.content}</div>
//                                 <div>
//                                     <h3 className={styles.name}>{selectedChat.name}</h3>
//                                     <p className={styles.status}>online</p>
//                                 </div>
//                             </div>
//                             <div className={styles.headerActions}>
//                                 <MdSearch className={styles.icon} />
//                                 <MdOutlineMoreVert className={styles.icon} />
//                             </div>
//                         </header>

//                         {/* Scrollable messages */}
//                         <div className={styles.messageArea}>
//                             {selectedChat.history.map((msg, i) => (
//                                 <MessageBubble key={i} message={msg} />
//                             ))}
//                         </div>

//                         {/* Footer */}
//                         <footer className={styles.chatFooter}>
//                             <FaRegSmile className={styles.footerIcon} />
//                             <MdAttachFile className={styles.footerIcon} />
//                             <input 
//                                 type="text" 
//                                 placeholder="Type a message" 
//                                 className={styles.messageInput} 
//                                 value={messageInput}
//                                 onChange={(e) => setMessageInput(e.target.value)}
//                                 onKeyDown={handleKeyPress}
//                             />
//                             {messageInput.trim() ? (
//                                 <MdSend className={styles.footerIcon} onClick={handleSend} />
//                             ) : (
//                                 <MdMic className={styles.footerIcon} />
//                             )}
//                         </footer>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }
// export default ArchivedChats;

