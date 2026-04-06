import React, { useState } from "react";
import StatusDisplay from "../components/StatusDisplay";
import QRScanner from "../components/QRScanner";

function Dashboard({ vendor }) {
  const [status, setStatus] = useState("Vendor Selected");

  const handleApprove = () => {
    setStatus("Funds Locked");
  };

  const handleScan = () => {
    setStatus("Delivery Confirmed & Payment Released");
  };

  return (
    <div>
      <h2>{vendor.name}</h2>
      <p>Price: ₹{vendor.price}</p>

      <button onClick={handleApprove}>Approve & Lock Funds</button>

      <QRScanner onScan={handleScan} />

      <StatusDisplay status={status} />
    </div>
  );
}

export default Dashboard;


