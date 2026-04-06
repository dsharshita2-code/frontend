import React, { useState } from "react";

function InputForm({ onSubmit }) {
  const [requirement, setRequirement] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(requirement);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter requirement"
        value={requirement}
        onChange={(e) => setRequirement(e.target.value)}
      />
      <button type="submit">Find Vendors</button>
    </form>
  );
}

export default InputForm;


