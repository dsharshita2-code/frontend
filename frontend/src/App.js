import "./styles/global.css";
import React, { useState } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";

function App() {
  const [selectedVendor, setSelectedVendor] = useState(null);

  return (
    <div>
      <Navbar />

      {!selectedVendor ? (
        <Home onNext={setSelectedVendor} />
      ) : (
        <Dashboard vendor={selectedVendor} />
      )}
    </div>
  );
}

export default App;