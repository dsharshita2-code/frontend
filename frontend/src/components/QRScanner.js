import React from "react";

function QRScanner({ onScan }) {
  return (
    <div>
      <h3>Scan QR Code</h3>
      <button onClick={onScan}>Simulate Scan</button>
    </div>
  );
}

export default QRScanner;