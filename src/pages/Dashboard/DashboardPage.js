import React from "react";
import StatsCard from "../../component/StatsCard/StatCard.js";
import TaskCard from  "../../component/TaskCard/TaskCard.js";
import FormInput from "../../component/FormInput/FormInput.js";
import NewTaskForm from "../../component/NewTask/NewTaskForm.js";

function DashboardPage() {
  return (
    <div className="w-full">
      {/* Stats */}
      <div className="flex gap-4 mb-6">
        <StatsCard title="Total Tasks" value="150" />
        <StatsCard title="Pending Tasks" value="25" />
        <StatsCard title="Completed Tasks" value="100" />
      </div>

      <div className="flex gap-6">
        {/* Recent Tasks */}
        <div className="flex-1 bg-white shadow-md p-4 rounded-md">
          <h2 className="text-lg font-bold mb-4">Recent Tasks</h2>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="px-4 py-2">Task</th>
                <th className="px-4 py-2">Serviceman</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              <TaskCard task="AC Repair" serviceman="Santosh Kumar" status="Pending" />
              <TaskCard task="Washing Machine Repair" serviceman="Ujjwal Kumar" status="In Progress" />
              <TaskCard task="Fridge Repair" serviceman="RAvi Kumar" status="Completed" />
              <TaskCard task="Washing Machine Repair" serviceman="Chengi Singh" status="In Progress" />
            </tbody>
          </table>
        </div>

        {/* New Task Form */}
        
          <NewTaskForm/>
        
      </div>
    </div>
  );
}

export default DashboardPage;
