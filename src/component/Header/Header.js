// // src/components/Header.js
// import React, { useState } from "react";
// import { Bell, LogOut, User, Settings, Menu, X } from "lucide-react";

// function Header({ onLogout }) {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="bg-white shadow-md w-full flex items-center justify-between px-6 py-3 sticky top-0 z-50">
//       {/* Left: Logo */}
//       <div className="flex items-center space-x-3">
//         <img src="/logo.png" alt="Company Logo" className="h-10 w-10" />
//         <h1 className="text-xl font-bold text-gray-800">Service Center</h1>
//       </div>

//       {/* Desktop Navigation */}
//       <nav className="hidden md:flex space-x-6">
//         <a href="/" className="text-gray-700 hover:text-blue-600">Dashboard</a>
//         <a href="/tasks" className="text-gray-700 hover:text-blue-600">Tasks</a>
//         <a href="/servicemen" className="text-gray-700 hover:text-blue-600">Servicemen</a>
//         <a href="/reports" className="text-gray-700 hover:text-blue-600">Reports</a>
//         <a href="/settings" className="text-gray-700 hover:text-blue-600">Settings</a>
//       </nav>

//       {/* Right Section */}
//       <div className="flex items-center space-x-4">
//         {/* Notifications */}
//         <button className="relative hidden md:block">
//           <Bell className="h-6 w-6 text-gray-600 hover:text-blue-600" />
//           <span className="absolute top-0 right-0 bg-red-500 text-white text-xs px-1 rounded-full">
//             3
//           </span>
//         </button>

//         {/* Profile Dropdown (Desktop Only) */}
//         <div className="relative hidden md:block group">
//           <button className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-md hover:bg-gray-200">
//             <User className="h-5 w-5 text-gray-600" />
//             <span className="text-gray-800 font-medium">Admin</span>
//           </button>

//           {/* Dropdown Menu */}
//           <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md hidden group-hover:block">
//             <a href="/settings" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
//               <Settings className="h-4 w-4 mr-2" /> Settings
//             </a>
//             <button
//               onClick={onLogout}
//               className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-gray-100"
//             >
//               <LogOut className="h-4 w-4 mr-2" /> Logout
//             </button>
//           </div>
//         </div>

//         {/* Mobile Hamburger */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
//         </button>
//       </div>

//       {/* Mobile Menu Drawer */}
//       {menuOpen && (
//         <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-start p-4 space-y-4 md:hidden">
//           <a href="/" className="text-gray-700 hover:text-blue-600">Dashboard</a>
//           <a href="/tasks" className="text-gray-700 hover:text-blue-600">Tasks</a>
//           <a href="/servicemen" className="text-gray-700 hover:text-blue-600">Servicemen</a>
//           <a href="/reports" className="text-gray-700 hover:text-blue-600">Reports</a>
//           <a href="/settings" className="text-gray-700 hover:text-blue-600">Settings</a>
//           <button
//             onClick={onLogout}
//             className="flex items-center text-red-600"
//           >
//             <LogOut className="h-5 w-5 mr-2" /> Logout
//           </button>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Header;


import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Header() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex justify-between p-4 bg-gray-800 text-white">
      <h1>Service Management</h1>
      <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
        Logout
      </button>
    </div>
  );
}

export default Header;
