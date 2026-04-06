import React, { useState } from "react";
import InputForm from "../components/InputForm";
import VendorList from "../components/VendorList";
import vendorsData from "../data/mockData";

function Home({ onNext }) {
  const [vendors, setVendors] = useState([]);

  const handleSearch = () => {
    setVendors(vendorsData);
  };

  return (
    <div>
      <InputForm onSubmit={handleSearch} />
      <VendorList vendors={vendors} onSelect={onNext} />
    </div>
  );
}

export default Home;