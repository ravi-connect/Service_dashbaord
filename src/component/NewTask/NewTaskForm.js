import { useState } from "react";

function NewTaskForm() {
  const [formData, setFormData] = useState({
    customer_name: "",
    service_type: "",
    address: "",
    assigned_to: "",
    due_date: "",
    notes: ""
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Task created successfully!");
        console.log("Task:", data.task);

        // reset form
        setFormData({
          customer_name: "",
          service_type: "",
          address: "",
          assigned_to: "",
          due_date: "",
          notes: ""
        });
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server error!");
    }
  };

  return (
    <form
      className="w-1/3 bg-white shadow-md p-4 rounded-md"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-bold mb-4">New Task</h2>

      <input
        type="text"
        name="customer_name"
        placeholder="Customer Name"
        value={formData.customer_name}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
        required
      />

      <input
        type="text"
        name="service_type"
        placeholder="Service Type"
        value={formData.service_type}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
        required
      />

      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
        required
      />

      <input
        type="number"
        name="assigned_to"
        placeholder="Assign To (User ID)"
        value={formData.assigned_to}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
      />

      <input
        type="date"
        name="due_date"
        value={formData.due_date}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
      />

      <textarea
        name="notes"
        placeholder="Notes"
        value={formData.notes}
        onChange={handleChange}
        className="w-full border p-2 mb-2 rounded"
      />

      <button
        type="submit"
        className="bg-gray-500 text-white px-4 py-2 rounded w-full mt-2"
      >
        Submit
      </button>
    </form>
  );
}

export default  NewTaskForm;