import React from "react";

function VendorCard({ vendor, onSelect }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{vendor.name}</h3>
      <p>Price: ₹{vendor.price}</p>
      <p>Trust Score: {vendor.trust}</p>
      <button onClick={() => onSelect(vendor)}>Select</button>
    </div>
  );
}

export default VendorCard;