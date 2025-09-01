import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md h-screen p-4">
      <h2 className="text-xl font-bold mb-6">DASHBOARD</h2>
      <ul className="space-y-4">
        <li><Link to="/" className="block hover:text-blue-500">📊 Dashboard</Link></li>
        <li><Link to="/assign-tasks" className="block hover:text-blue-500">📝 Assign Tasks</Link></li>
        <li><Link to="/servicemen" className="block hover:text-blue-500">👨 Servicemen</Link></li>
        <li><Link to="/reports" className="block hover:text-blue-500">📑 Reports</Link></li>
        <li><Link to="/settings" className="block hover:text-blue-500">⚙️ Settings</Link></li>
        <li><Link to="/manageuser" className="block hover:text-blue-500">👨 Manage User</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
