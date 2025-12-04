import riceThumbnail from "../assets/rice.png";
import logo from "../assets/meta-logo.webp";

export const groceryData = {
  product_id: "GR-XYZ-RICE-001",
  sector: "Grocery",
  category: "Rice",
  product_name: "Basmati Rice",
  product_description: "Premium long-grain basmati rice, aromatic and fluffy.",
  product_thumbnail: riceThumbnail,
  status: "active",
  supplier: {
    supplier_id: "SUP001",
    supplier_name: "Meta Private Industries",
    logo: logo, // 👈 supplier logo
    contact_person: {
      name: "Sita Sharma",
      role: "Logistics Manager",
      mobile: "+977-9812345678",
      alternative_mobile: "+977-1-5555556", // 👈 backup landline
      whatsapp_number: "", // optional, only if filled
      viber_number: "", // optional, only if filled
    },
    office_email: "info@metapi.com",
    office_phone: "+977-1-5555555", // 👈 main office number
    office_mobile: "+977-9801234567", // 👈 direct mobile
    emergency_contact: "+977-9807654321", // 👈 emergency number
  },
  variations: [
    {
      variation_id: "GR-XYZ-RICE-5KG-PACKET-001",
      measurement: {
        type: "weight",
        value: 5,
        unit: "kg",
      },
      packaging: {
        form: "packet",
        unit: "packet",
      },
      price: {
        amount: 750,
        currency: "currency",
      },
      stock: {
        quantity: 120,
        location: "Shelf A",
        batches: [
          {
            batch_id: "BATCH20251101",
            manufacture_date: "2025-11-01",
            expiry_date: "2027-11-01",
            quantity: 50,
          },
        ],
      },
    },
    {
      variation_id: "GR-XYZ-RICE-20KG-002",
      form: "family pack",
      weight: "20 kg",
      price: 2800,
      currency: "currency",
      quantity: 60,
      unit: "bag",
      location: "Shelf B",
      batches: [
        {
          batch_id: "BATCH20251101",
          manufacture_date: "2025-11-01",
          expiry_date: "2027-11-01",
        },
      ],
    },
  ],
  remarks: [
    {
      remark_id: "RMK001",
      note: "Store in dry place",
      created_at: "2025-12-01",
      author_id: "USR001",
      author_name: "Manish Bataju",
    },
    {
      remark_id: "RMK002",
      note: "Batch BATCH20251101 had faulty packaging",
      created_at: "2025-12-02",
      author_id: "USR002",
      author_name: "Sita Sharma",
    },
  ],
};
