 import generateProductCode from '../data/logic/generateProductCode'; 



export const GroceryCard = ({ product }) => {
  return (
    <div className="border border-green-300 rounded-lg p-4 m-4 max-w-md font-sans shadow-sm">
      {/* Thumbnail */}
      <img
        src={product.product_thumbnail}
        alt={product.product_name}
        className="w-full h-auto rounded-md"
      />

      {/* Product Info */}
      <h2 className="text-xl font-semibold mt-2">{product.product_name}</h2>
      <p className="text-gray-700">{product.product_description}</p>
      <p><strong>ID:</strong> {generateProductCode(product)}</p>
      <p><strong>Status:</strong> {product.status}</p>

      {/* Supplier / Brand */}
      <div className="mt-3 p-2 bg-green-50 rounded-md ">
        <h4 className="font-bold">Brand / Supplier</h4>
        <img src={product.supplier.logo} alt={product.supplier.supplier_name} className="w-16 h-16 object-contain" />

        <div className="flex ">
          <div className=" font-semibold">Supplier:</div>
          <div className="w-2/3">{product.supplier.supplier_name}</div>
        </div>
        <p><strong>Contact Person:</strong>{product.supplier.contact_person.name}</p>
        <p><strong>Designation:</strong> {product.supplier.contact_person.role}</p>
        <p><strong>Mobile:</strong> {product.supplier.mobile}</p>
        <p><strong>Alternative:</strong> {product.supplier.alternative_mobile}</p>
        <p><strong>Office Email:</strong> {product.supplier.office_email}</p>
        <p><strong>Office Phone:</strong> {product.supplier.office_phone}</p>
        <p><strong>Office Mobile:</strong> {product.supplier.office_mobile}</p>
        <p><strong>Emergency:</strong> {product.supplier.emergency_contact}</p>
      </div>

      {/* Variations (pack sizes, family packs, etc.) */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Available Packs</h3>
        <ul className="list-disc list-inside">
          {product.variations.map(variation => (
            <li key={variation.variation_id} className="mb-2 border-b pb-2">
              <strong>{variation.form}</strong> — {variation.currency} {variation.price}
              <br />
              Size: {variation.weight} | Stock: {variation.quantity} {variation.unit}
              <br />
              Location: {variation.location}
            </li>
          ))}
        </ul>
      </div>
      <div className="remarks mt-2">
  <strong>Remarks:</strong>
  <ul className="list-disc ml-5 text-sm text-gray-700">
    {product.remarks.map((remark) => (
      <li key={remark.remark_id}>
        {remark.note + " "} 
        <span className="text-gray-500">
          ({remark.created_at} by {remark.author_name})
        </span>
        <button 
          onClick={() => handleDeleteRemark(remark.remark_id)} 
          className="ml-2 text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </li>
    ))}
  </ul>
</div>
</div>
  );
};

function handleDeleteRemark(id) {
  setProduct({
    ...product,
    remarks: product.remarks.filter(r => r.remark_id !== id)
  });
}

