// // src/pages/AssignedTasksPage.js
// import React from "react";

// function AssignedTasksPage() {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Assigned Tasks</h1>

//       {/* Filters */}
//       <div className="flex gap-4 mb-4">
//         <input type="text" placeholder="Search Task..." className="border px-3 py-2 rounded" />
//         <select className="border px-3 py-2 rounded">
//           <option>Status</option>
//           <option>Pending</option>
//           <option>In Progress</option>
//           <option>Completed</option>
//         </select>
//       </div>

//       {/* Task Table */}
//       <table className="w-full border">
//         <thead>
//           <tr className="bg-gray-100">
//             <th className="px-4 py-2">Task</th>
//             <th className="px-4 py-2">Customer</th>
//             <th className="px-4 py-2">Serviceman</th>
//             <th className="px-4 py-2">Status</th>
//             <th className="px-4 py-2">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr className="border-t">
//             <td className="px-4 py-2">AC Repair</td>
//             <td className="px-4 py-2">John Smith</td>
//             <td className="px-4 py-2">Ravi Kumar</td>
//             <td className="px-4 py-2 text-yellow-600">Pending</td>
//             <td className="px-4 py-2">
//               <button className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default AssignedTasksPage;
// src/pages/AssignedTasksPage.js
import React from "react";

function AssignedTasksPage() {
  const tasks = [
    { id: 1, task: "AC Repair", customer: "Ravi Kumar", serviceman: "John Doe", due: "2025-08-25", status: "Pending" },
    { id: 2, task: "Fridge Repair", customer: "Priya Sharma", serviceman: "Jane Smith", due: "2025-08-24", status: "Completed" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Assigned Tasks</h1>
      <input type="text" placeholder="Search tasks..." className="border p-2 rounded w-full mb-4" />
      
      <div className="bg-white shadow-md rounded-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Task</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Serviceman</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="p-3">{t.task}</td>
                <td className="p-3">{t.customer}</td>
                <td className="p-3">{t.serviceman}</td>
                <td className="p-3">{t.due}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${t.status === "Completed" ? "bg-green-200 text-green-800" : "bg-yellow-200 text-yellow-800"}`}>
                    {t.status}
                  </span>
                </td>
                <td className="p-3">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded mr-2">View</button>
                  <button className="bg-gray-500 text-white px-3 py-1 rounded">Reassign</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssignedTasksPage;
