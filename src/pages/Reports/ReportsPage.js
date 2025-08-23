// src/pages/ReportsPage.js
import React from "react";

function ReportsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reports</h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white shadow rounded">Total Tasks: 150</div>
        <div className="p-4 bg-white shadow rounded">Completed: 120</div>
        <div className="p-4 bg-white shadow rounded">Pending: 30</div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-bold mb-4">Task Trends</h2>
        {/* Placeholder for chart */}
        <div className="h-48 bg-gray-100 flex items-center justify-center">Chart Here</div>
      </div>
    </div>
  );
}
export default ReportsPage;
