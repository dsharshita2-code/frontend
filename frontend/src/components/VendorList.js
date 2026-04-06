import React from "react";
import VendorCard from "./VendorCard";

function VendorList({ vendors, onSelect }) {
  return (
    <div>
      {vendors.map((v) => (
        <VendorCard key={v.id} vendor={v} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default VendorList;