import React from "react";

function StatsCard({ title, value }) {
  return (
    <div className="bg-white shadow-md p-4 rounded-md text-center w-48">
      <h3 className="text-gray-600">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default StatsCard;
