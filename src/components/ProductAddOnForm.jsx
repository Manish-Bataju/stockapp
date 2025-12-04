import React, { useState } from "react";
import cameraIcon from "../assets/icons/camera.svg";

function ProductAddOnForm({ categories = [], suppliers = [], onSubmit }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");

  // Product fields
  const [productId, setProductId] = useState("");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productThumbnail, setProductThumbnail] = useState("");
  const [status, setStatus] = useState("active");
  const [variations, setVariations] = useState([]);
  const [variationType, setVariationType] = useState("");
  const [measurementValue, setMeasurementValue] = useState("");
  const [measurementUnit, setMeasurementUnit] = useState("");


  // Supplier selection
  const [selectedSupplier, setSelectedSupplier] = useState("");

  // Supplier fields (only used if "custom")
  const [supplierName, setSupplierName] = useState("");
  const [supplierLogo, setSupplierLogo] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactRole, setContactRole] = useState("");
  const [contactMobile, setContactMobile] = useState("");
  const [altMobile, setAltMobile] = useState("");
  const [officeEmail, setOfficeEmail] = useState("");
  const [officePhone, setOfficePhone] = useState("");
  const [officeMobile, setOfficeMobile] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [currency, setCurrency] = useState("NPR"); 

  // Format category input
  const formatCategory = (value) => {
    const noNumbers = value.replace(/[0-9]/g, "");
    const trimmed = noNumbers.trim();
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  };

  const addVariation = () => {
    setVariations([
      ...variations,
      {
        measurementValue: "",
        measurementUnit: "",
        packagingForm: "",
        price: {currency, amount:""},
        quantity: "",
        location: ""
      }
    ]);
  };
  
  const updateVariation = (index, field, value) => {
    const newVariations = [...variations];
    newVariations[index][field] = value;
    setVariations(newVariations);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalCategory =
      selectedCategory === "custom"
        ? formatCategory(customCategory)
        : formatCategory(selectedCategory);
      
     

    const newProduct = {
      product_id: productId,
      category: finalCategory,
      product_name: productName,
      product_description: productDescription,
      product_thumbnail: productThumbnail,
      measurement: {
        value: measurementValue,
        unit: measurementUnit
      },
      price: { currency, amount: parseFloat(basePrice) },
      status,
      supplier:
        selectedSupplier === "custom"
          ? {
              supplier_name: supplierName,
              logo: supplierLogo,
              contact_person: {
                name: contactName,
                role: contactRole,
                mobile: contactMobile,
                alternative_mobile: altMobile,
              },
              office_email: officeEmail,
              office_phone: officePhone,
              office_mobile: officeMobile,
              emergency_contact: emergencyContact,
            }
          : { supplier_id: selectedSupplier },
      variations: [],
      remarks: [],
    };

    onSubmit(newProduct);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
        <div className="flex flex-row items-center w-full">
        <h3>Add New Product</h3> 
        </div>
      
      <div className="grid grid-cols-3 gap-4 items-center border border-amber-200 p-5">       

      {/* Category */}

      {/* Category row */}
      <div className=" text-left col-span-1">
      <label htmlFor="category" className="col-span-1 font-medium"> Category: </label>
      </div>
    
    <div className="col-span-2 text-left">
    <select
    id="category"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="border rounded px-2 py-1 w-full"
  >
    <option value="">-- Select Category --</option>
    {categories.map((cat) => (
      <option key={cat} value={cat}>
        {cat}
      </option>
    ))}
    <option value="custom">Other (Add New)</option>
  </select>

  {/* Custom category row (only shows if selected) */}
  {selectedCategory === "custom" && (
    <>
      <label htmlFor="customCategory" className="font-medium">
        Enter New Category:
      </label>
      <input
        id="customCategory"
        type="text"
        value={customCategory}
        onChange={(e) => setCustomCategory(e.target.value)}
        className="border rounded px-2 py-1 w-full"
      />
    </>
  )}
    </div>
  
     
      {/* Product Info */}
      <label htmlFor="productId" className="font-medium col-span-1 text-left">Product ID:</label>
      <input id="productId"  type="text" value={productId} onChange={(e) => setProductId(e.target.value)}             
      className="border col-span-2 rounded px-2 py-1 w-full" />
      
     
      <label htmlFor="productName" className="font-medium col-span-1 text-left">Product Name:</label>
    <input id="productName" type="text"  value={productName} onChange={(e) => setProductName(e.target.value)}
    className="border col-span-2 rounded px-2 py-1 w-full" />

{/* Measurement */}
<label htmlFor="measurementValue" className="font-medium col-span-1 text-left">
  Measurement:
</label>
<div className="col-span-2 flex gap-2">
  <input
    id="measurementValue"
    type="number"
    value={measurementValue}
    onChange={(e) => setMeasurementValue(e.target.value)}
    className="border rounded px-2 w-1/2"
    placeholder="e.g. 5"
  />
  <select
    id="measurementUnit"
    value={measurementUnit}
    onChange={(e) => setMeasurementUnit(e.target.value)}
    className="border rounded px-2 w-1/2"
  >
    <option value="">-- Unit --</option>
    <option value="kg">Kilogram (kg)</option>
    <option value="g">Gram (g)</option>
    <option value="l">Liter (L)</option>
    <option value="ml">Milliliter (ml)</option>
    <option value="pcs">Pieces</option>
    <option value="size">Size</option>
  </select>
</div>

<label htmlFor="Price" className="font-medium col-span-1 text-left"> Price: </label>
<div className="relative w-full">
<span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600">
 {currency}
</span>
<input
  id="Price"
  type="number"
  step="0.01"
  value={basePrice}
  onChange={(e) => setBasePrice(e.target.value)}
  className="border rounded pl-12 px-2 py-1 w-full" // extra left padding
  placeholder="750.00"
/>
</div>

{/* Variations Section */}
  <div className="col-span-3">
    {variations.map((variation, index) => (
    <div key={index} className="grid grid-cols-3 gap-2 items-center">
      <h2 className="col-span-3">Adding Variations</h2>
      {/* Measurement */}
      <label className="col-span-1 text-right ">Measurement:</label>
      <div className="col-span-2 flex gap-2">
        <input
          type="number"
          value={variation.measurementValue}
          onChange={(e) => updateVariation(index, "measurementValue", e.target.value)}
          className="border rounded px-2 py-1 w-1/2"
          placeholder="e.g. 5"
        />
        <select
          value={variation.measurementUnit}
          onChange={(e) => updateVariation(index, "measurementUnit", e.target.value)}
          className="border rounded px-2 py-1 w-1/2"
        >
          <option value="">-- Unit --</option>
          <option value="kg">Kg</option>
          <option value="g">grams</option>
          <option value="l">Litre</option>
          <option value="ml">ml</option>
          <option value="pcs">Pcs</option>
        </select>
      </div>

      {/* Packaging */}
      <label className="col-span-1 text-right">Packaging:</label>
      <input
        type="text"
        value={variation.packagingForm}
        onChange={(e) => updateVariation(index, "packagingForm", e.target.value)}
        className="col-span-2 border rounded px-2 py-1 w-full"
        placeholder="e.g. packet, sack, bottle"
      />

      {/* Price */}
      <label className="col-span-1 text-right">Price:</label>
      <div className="col-span-2 relative w-full">
  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600">
    {variation.price.currency}
  </span>
  <input
    type="number"
    step="0.01"
    value={variation.price.amount}
    onChange={(e) =>
      updateVariation(index, "price", {
        ...variation.price,
        amount: e.target.value
      })
    }
    className="border rounded pl-12 px-2 py-1 w-full"
    placeholder="750.50"
  />
</div>

      {/* Quantity */}
      <label className="col-span-1 text-right">Stock Quantity:</label>
      <input
        type="number"
        value={variation.quantity}
        onChange={(e) => updateVariation(index, "quantity", e.target.value)}
        className="col-span-2 border rounded px-2 py-1 w-full"
      />

      {/* Location */}
      <label className="col-span-1 text-right">Location:</label>
      <input
        type="text"
        value={variation.location}
        onChange={(e) => updateVariation(index, "location", e.target.value)}
        className="col-span-2 border rounded px-2 py-1 w-full"
      />
    </div>
  ))}

  <button
    type="button"
    onClick={addVariation}
    className="mt-2 bg-amber-300 px-3 py-1 rounded"
  >
    + Add Variation
  </button>
  </div>

    <label htmlFor="productDescription" className="font-medium col-span-1 text-left">Description:</label>
    <textarea id="productDescription"  value={productDescription} onChange={(e) => setProductDescription(e.target.value)}
    className="border col-span-2 rounded px-2 py-1 w-full" />
      
      

  {/* First column: label */}
  <div className="col-span-1 text-left font-medium"><strong>Thumbnail:</strong>  </div>

  {/* Second column: conditional rendering */}
  <div className="col-span-2">
    {!productThumbnail ? (
      <div className="flex items-center gap-4">
        {/* Upload from desktop */}
        <input
  id="desktopUpload"
  type="file"
  accept="image/*"
  style={{ display: "none" }}
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductThumbnail(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }}
/>

{/* Custom button that triggers the hidden input */}
<button
type="button"
onClick={() => document.getElementById("desktopUpload").click()}
className="bg-amber-300 px-3 py-1 rounded"
>
Upload Thumbnail
</button>

        {/* Camera capture */}
        <button
          type="button"
          onClick={() => document.getElementById("cameraInput").click()}
          className="cursor-pointer"
        >
          <img
            src={cameraIcon}
            alt="camera"
            className="w-8 h-8 object-cover cursor-pointer"
          />
        </button>
        <input
          id="cameraInput"
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => {
                setProductThumbnail(reader.result);
              };
              reader.readAsDataURL(file);
            }
          }}
        />
      </div>
    ) : (
      /* Thumbnail preview */
      <div className="relative group inline-block">
        <img
          src={productThumbnail}
          alt="Product Thumbnail"
          className="w-20 h-20 object-cover border rounded cursor-pointer transition-transform duration-200 group-hover:scale-500"
        />
      </div>
    )}
  </div>


      

      {/* Supplier */}
      <h4 className="col-span-1 text-left"><strong>Supplier:</strong> </h4>

      <div className="col-span-2">
        <select
          value={selectedSupplier}
          onChange={(e) => setSelectedSupplier(e.target.value)}
        >
          <option value="">-- Select Supplier --</option>
          {suppliers.map((sup) => (
            <option key={sup.supplier_id} value={sup.supplier_id}>
              {sup.supplier_name}
            </option>
          ))}
          <option value="custom">Other (Add New)</option>
        </select>

      {selectedSupplier === "custom" && (
        <>
          <label>
            Supplier Name:
            <input type="text" value={supplierName} onChange={(e) => setSupplierName(e.target.value)} />
          </label>
          <label>
            Logo URL:
            <input type="text" value={supplierLogo} onChange={(e) => setSupplierLogo(e.target.value)} />
          </label>
          <label>
            Contact Person Name:
            <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)} />
          </label>
          <label>
            Role:
            <input type="text" value={contactRole} onChange={(e) => setContactRole(e.target.value)} />
          </label>
          <label>
            Mobile:
            <input type="text" value={contactMobile} onChange={(e) => setContactMobile(e.target.value)} />
          </label>
          <label>
            Alternative Mobile:
            <input type="text" value={altMobile} onChange={(e) => setAltMobile(e.target.value)} />
          </label>
          <label>
            Office Email:
            <input type="email" value={officeEmail} onChange={(e) => setOfficeEmail(e.target.value)} />
          </label>
          <label>
            Office Phone:
            <input type="text" value={officePhone} onChange={(e) => setOfficePhone(e.target.value)} />
          </label>
          <label>
            Office Mobile:
            <input type="text" value={officeMobile} onChange={(e) => setOfficeMobile(e.target.value)} />
          </label>
          <label>
            Emergency Contact:
            <input type="text" value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} />
          </label>
        </>
      )}
      </div>
      

      <button type="submit" className="col-span-3">Save Product</button>

      </div>
      
    </form>
  );
}

export default ProductAddOnForm;


