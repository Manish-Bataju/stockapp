// productData.js
export const pharmacyData = {
  product_id: "PH-ABC-PAINKILLER-001",
  category: "Pharmacy",
  product_name: "Pain Relief Tablets",
  product_description: "Fast-acting tablets for headache and muscle pain.",
  product_thumbnail: "/images/painkiller.png",
  status: "active",
  supplier: {
    supplier_id: "SUP-ABC",
    supplier_name: "ABC Pharmaceuticals Pvt Ltd",
    contact: "support@abcpharma.com",
    phone: "+977-1-5555555",
  },
  variations: [
    {
      variation_id: "DR-ABC-PAINKILLER-10TAB-001",
      form: "Strip",
      weight: "10 tablets",
      price: 120.75,
      currency: "NRs",
      quantity: 500,
      unit: "strip",
      location: "Pharmacy Shelf A",
      packaging: [
        {
          level: "strip",
          contains: 10,
          unit: "tablets",
          barcode: "111111111111",
        },
        { level: "box", contains: 10, unit: "strip", barcode: "222222222222" },
      ],
      batches: [
        {
          batch_id: "BATCH20251101",
          manufacturing_date: "2025-11-01",
          expiry_date: "2027-11-01",
          cartons: 15, // number of cartons received
          units_per_carton: 20, // each carton contains 20 boxes
          unit: "box", // type of unit inside carton
        },
        {
          batch_id: "BATCH20251201",
          manufacturing_date: "2025-12-01",
          expiry_date: "2027-12-01",
          cartons: 15, // number of cartons received
          units_per_carton: 20, // each carton contains 20 boxes
          unit: "box", // type of unit inside carton
        },
      ],
    },
    {
      variation_id: "DR-ABC-PAINKILLER-20TAB-002",
      form: "family pack",
      weight: "20 tablets",
      price: 220,
      currency: "NPR",
      quantity: 250,
      unit: "strip",
      location: "Pharmacy Shelf B",
      packaging: [
        {
          level: "strip",
          contains: 20,
          unit: "tablets",
          barcode: "333333333333",
        },
        { level: "box", contains: 12, unit: "strip", barcode: "444444444444" },
      ],
      batches: [
        {
          batch_id: "BATCH20251115",
          manufacturing_date: "2025-11-15",
          expiry_date: "2027-11-15",
          quantity: 250,
        },
      ],
    },
  ],
};
