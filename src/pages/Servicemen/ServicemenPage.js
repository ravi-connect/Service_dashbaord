// src/pages/ServicemenPage.js
import React from "react";

function ServicemenPage() {
  const servicemen = [
    { name: "Ravi Kumar", role: "AC Technician", status: "Available" },
    { name: "Ajay Singh", role: "Fridge Repair", status: "Busy" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Servicemen</h1>
      <div className="grid grid-cols-3 gap-4">
        {servicemen.map((s, index) => (
          <div key={index} className="border p-4 rounded shadow">
            <h2 className="font-bold">{s.name}</h2>
            <p>{s.role}</p>
            <span className={`px-2 py-1 text-sm rounded ${s.status === "Available" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}>
              {s.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ServicemenPage;
