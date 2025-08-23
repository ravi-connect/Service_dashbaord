import React from "react";

function FormInput({ label, type = "text", ...props }) {
  return (
    <div className="mb-3">
      <label className="block text-sm text-gray-700">{label}</label>
      <input
        type={type}
        className="w-full border p-2 rounded mt-1"
        {...props}
      />
    </div>
  );
}

export default FormInput;
