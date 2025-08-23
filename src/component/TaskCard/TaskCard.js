import React from "react";

function TaskCard({ task, serviceman, status }) {
  return (
    <tr className="border-b">
      <td className="px-4 py-2">{task}</td>
      <td className="px-4 py-2">{serviceman}</td>
      <td className="px-4 py-2">{status}</td>
      <td className="px-4 py-2">
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Action</button>
      </td>
    </tr>
  );
}

export default TaskCard;
