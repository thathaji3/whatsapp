import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Chats from './pages/chats';
import Calls from './pages/calls';
import StaredMessage from './pages/staredmessage';
import ArchivedChats from './pages/Archievedchats';
import Settings from './pages/settings';
import Profile from './pages/profile';
import Status from './pages/status';
import Sidenav from './components/Sidenav';
import Header from './components/header';
function App() {
  return (
    <div>
        <BrowserRouter> 
         <Header/>
         <Sidenav/>
        <Routes>
                <Route path="chats" element={<Chats/>}/>  {/* charts problem*/}
                <Route path="calls" element={<Calls/>}/> 
                <Route path="status" element={<Status/>}/>
                <Route path="staredMessages" element={<StaredMessage/>}/>
                <Route path="archivedChats" element={<ArchivedChats/>}/>
                <Route path="settings" element={<Settings/>}/>
                <Route path="profile" element={<Profile/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  )
}
export default App;








// import React, { useState } from 'react';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Chats from './pages/chats';
// import Calls from './pages/calls';
// import StaredMessage from './pages/staredmessage';
// import ArchivedChats from './pages/Archievedchats';
// import Settings from './pages/settings';
// import Profile from './pages/profile';
// import Status from './pages/status';
// import Sidenav from './components/Sidenav';
// import Header from './components/header';
// import "./App.css";

// function App() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <BrowserRouter>
//       {/* Header stays fixed at top */}
//       <Header />

//       <div className="appWrapper">
//         {/* Fixed sidenav */}
//         <Sidenav isOpen={isOpen} setIsOpen={setIsOpen} />

//         {/* Main content area shifts based on sidenav width */}
//         <div className={`mainContent ${isOpen ? "expanded" : ""}`}>
//           <Routes>
//             <Route path="/chats" element={<Chats />} />
//             <Route path="/calls" element={<Calls />} />
//             <Route path="/status" element={<Status />} />
//             <Route path="/staredMessages" element={<StaredMessage />} />
//             <Route path="/archivedChats" element={<ArchivedChats />} />
//             <Route path="/settings" element={<Settings />} />
//             <Route path="/profile" element={<Profile />} />
//           </Routes>
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

