

// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// //  import DashboardPage from "../pages/Dashboard/DashboardPage";
// // import AssignTasksPage from "../pages/AssignTasks/AssignTasksPage.js";
// // import ServicemenPage from "../pages/Servicemen/ServicemenPage.js";
// // import ReportsPage from "../pages/Reports/ReportsPage.js";
// // import SettingsPage from "../pages/Settings/SettingsPage.js";
// // import Sidebar from "../component/Sidebar/Sidebar.js";

// // function AppRouter() {
// //   return (
// //     <Router>

// //       <div className="flex w-full">
// //         <Sidebar />
// //         <div className="flex-1 p-6">
// //           <Routes>
// //             <Route path="/" element={<DashboardPage />} />
// //             <Route path="/assign-tasks" element={<AssignTasksPage />} />
// //             <Route path="/servicemen" element={<ServicemenPage />} />
// //             <Route path="/reports" element={<ReportsPage />} />
// //             <Route path="/settings" element={<SettingsPage />} />
// //           </Routes>
// //         </div>
// //       </div>
// //     </Router>
// //   );
// // }

// // export default AppRouter;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import DashboardPage from "../pages/Dashboard/DashboardPage";
// import AssignTasksPage from "../pages/AssignTasks/AssignTasksPage";
// import ServicemenPage from "../pages/Servicemen/ServicemenPage";
// import ReportsPage from "../pages/Reports/ReportsPage";
// import SettingsPage from "../pages/Settings/SettingsPage";
// import Signup from "../pages/Signup/Signup.js";
// import Login from "../pages/Login/Login.js";
// import Sidebar from "../component/Sidebar/Sidebar";
// import Header from "../component/Header/Header.js"
// // import Header from "../component/Header/Header"; 

// function AppRouter() {
//   const handleLogout = () => {
//     console.log("User logged out");
//     // TODO: add your logout logic (clear token, redirect, etc.)
//   };

//   return (
//     <Router>
//       <div className="flex flex-col w-full h-screen">
//         {/* Header always at top */}
//         <Header onLogout={handleLogout} />

//         {/* Main layout below header */}
//         <div className="flex flex-1 overflow-hidden">
//           {/* Sidebar (hidden on mobile if you want) */}
//           <Sidebar />

//           {/* Page Content */}
//           <div className="flex-1 p-6 overflow-y-auto">
//             <Routes>
//               <Route path="/" element={<DashboardPage />} />
//               <Route path="/assign-tasks" element={<AssignTasksPage />} />
//               <Route path="/servicemen" element={<ServicemenPage />} />
//               <Route path="/reports" element={<ReportsPage />} />
//               <Route path="/settings" element={<SettingsPage />} />
//               <Route path="/login" element={<Login />} />
//               {/* <Route path="/signup" element={<Signup />} /> */}

//             </Routes>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default AppRouter;



import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "../component/ProtectedRoute";

import DashboardPage from "../pages/Dashboard/DashboardPage";
import AssignTasksPage from "../pages/AssignTasks/AssignTasksPage";
import ServicemenPage from "../pages/Servicemen/ServicemenPage";
import ReportsPage from "../pages/Reports/ReportsPage";
import SettingsPage from "../pages/Settings/SettingsPage";
import Login from "../pages/Login/Login";
import Sidebar from "../component/Sidebar/Sidebar";
import Header from "../component/Header/Header";
import ManageUsersPage from "../pages/ManageUser/ManageuserPage";

function AppRouter() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route */}
         
          <Route path="/login" element={ <div  className="flex-1 p-6 overflow-y-auto"><Login /></div>} />
          
          {/* Protected routes (with layout) */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="flex flex-col w-full h-screen">
                  <Header />
                  <div className="flex flex-1 overflow-hidden">
                    <Sidebar />
                    <div className="flex-1 p-6 overflow-y-auto">
                      <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/assign-tasks" element={<AssignTasksPage />} />
                        <Route path="/servicemen" element={<ServicemenPage />} />
                        <Route path="/reports" element={<ReportsPage />} />
                        <Route path="/settings" element={<SettingsPage />} />
                        <Route path="/manageuser" element={<ManageUsersPage />} />

                      </Routes>
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default AppRouter;





