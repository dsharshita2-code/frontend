import { useState } from "react";

export default function useVendors() {
  const [vendors, setVendors] = useState([]);

  return { vendors, setVendors };
}