import { useState } from "react";
import whatsappIcon from '../../assets/icons/whatsapp.png';
import viberIcon from '../../assets/icons/viber.png';

function SupplierForm() {
  const [supplier, setSupplier] = useState({
    supplier_name: "",
    contact_person: { name: "", role: "" },
    mobile: "",
    alternative_phone: "",
    contact_email: "",
    phone: "",
    emergency_contact: "",
    logo: null
  });

  const [error, setError] = useState("");

  const validateMobileNumber = (input) => {
    const regex = /^\d{10}$/; // exactly 10 digits
    if (!regex.test(input)) {
      return "Mobile number must be exactly 10 digits, no spaces or alphabets.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "");
      setSupplier({ ...supplier, [name]: digitsOnly });
      setError(validateMobileNumber(digitsOnly));
    } else if (name === "contact_person_name") {
      setSupplier({
        ...supplier,
        contact_person: { ...supplier.contact_person, name: value }
      });
    } else if (name === "contact_person_role") {
      setSupplier({
        ...supplier,
        contact_person: { ...supplier.contact_person, role: value }
      });
    } else {
      setSupplier({ ...supplier, [name]: value });
    }
  };

  const handleLogoUpload = (e) => {
    setSupplier({ ...supplier, logo: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Supplier Data:", supplier);
  };

  return (
    <form className="supplier-form space-y-4 p-4 border rounded" onSubmit={handleSubmit}>
      <div>
        <label>Supplier Name</label>
        <input
          type="text"
          name="supplier_name"
          value={supplier.supplier_name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter supplier name"
        />
      </div>

      <div>
        <label>Contact Person Name</label>
        <input
          type="text"
          name="contact_person_name"
          value={supplier.contact_person.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter contact person name"
        />
      </div>

      <div>
        <label>Contact Person Role</label>
        <input
          type="text"
          name="contact_person_role"
          value={supplier.contact_person.role}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter role (e.g. Logistics Manager)"
        />
      </div>

      <div>
        <label>Mobile Number</label>
        <input
          type="tel"
          name="mobile"
          value={supplier.mobile}
          onChange={handleChange}
          onWheel={(e) => e.target.blur()}
          maxLength={10}
          className="border p-2 rounded w-full"
          placeholder="Enter 10-digit mobile number"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>

      <div>
        <label>Alternative Phone</label>
        <input
          type="tel"
          name="alternative_phone"
          value={supplier.alternative_phone}
          onChange={handleChange}
          onWheel={(e) => e.target.blur()}
          maxLength={10}
          className="border p-2 rounded w-full"
          placeholder="Enter alternative phone"
        />
      </div>

      <div>
        <label>Main Phone</label>
        <input
          type="tel"
          name="phone"
          value={supplier.phone}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter main office phone"
        />
      </div>

      <div>
        <label>Emergency Contact</label>
        <input
          type="tel"
          name="emergency_contact"
          value={supplier.emergency_contact}
          onChange={handleChange}
          onWheel={(e) => e.target.blur()}
          maxLength={10}
          className="border p-2 rounded w-full"
          placeholder="Enter emergency contact"
        />
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          name="contact_email"
          value={supplier.contact_email}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter contact email"
        />
      </div>

      <div>
        <label>Supplier Logo</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleLogoUpload}
          className="border p-2 rounded w-full"
        />
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Save Supplier
      </button>

      <div className="flex space-x-4">
         {/* WhatsApp */}
        <a href={`https://wa.me/${supplier.mobile}`} target="_blank" rel="noopener noreferrer">
        <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
        </a>

         {/* Viber */}
         <a href={`viber://chat?number=${supplier.mobile}`} target="_blank" rel="noopener noreferrer">
        <img src={viberIcon} alt="Viber" className="w-6 h-6" />
         </a>
</div>
    </form>
  );
}

export default SupplierForm;
