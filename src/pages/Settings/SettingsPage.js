// src/pages/SettingsPage.js
import React from "react";

function SettingsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      
      <form className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium">Company Name</label>
          <input type="text" className="border px-3 py-2 w-full rounded" />
        </div>
        <div>
          <label className="block font-medium">Contact Email</label>
          <input type="email" className="border px-3 py-2 w-full rounded" />
        </div>
        <div>
          <label className="block font-medium">Notifications</label>
          <input type="checkbox" className="mr-2" /> Enable notifications
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}
export default SettingsPage;
