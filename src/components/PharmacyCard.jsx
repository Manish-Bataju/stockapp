import React from 'react';

export const PharmacyCard = ({ product }) => {
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-4 max-w-md font-sans shadow-sm">
      {/* Thumbnail */}
      <img
        src={product.product_thumbnail}
        alt={product.product_name}
        className="w-full h-auto rounded-md"
      />

      {/* Product Info */}
      <h2 className="text-xl font-semibold mt-2">{product.product_name}</h2>
      <p className="text-gray-700">{product.product_description}</p>
      <p><strong>ID:</strong> {product.product_id}</p>
      <p><strong>Status:</strong> {product.status}</p>

      {/* Supplier */}
      <div className="mt-3 p-2 bg-gray-100 rounded-md">
        <h4 className="font-bold">Supplier</h4>
        <p>{product.supplier.supplier_name}</p>
        <p>{product.supplier.contact}</p>
        <p>{product.supplier.phone}</p>
      </div>

      {/* Variations */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Variations</h3>
        <ul className="list-disc list-inside">
          {product.variations.map(variation => (
            <li key={variation.variation_id} className="mb-2 border-b pb-2">
              <strong>{variation.form}</strong> — {variation.currency} {variation.price}
              <br />
              Stock: {variation.quantity} {variation.unit} | Location: {variation.location}

              {/* Packaging hierarchy */}
              {variation.packaging && (
                <div className="mt-1 pl-4">
                  <h4 className="font-bold">Packaging</h4>
                  <ul className="list-disc list-inside">
                    {variation.packaging.map((pkg, index) => (
                      <li key={index}>
                        {pkg.level} → contains {pkg.contains} {pkg.unit}  
                        {pkg.barcode && <span> | Barcode: {pkg.barcode}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

                {/* Batch details */}
                {variation.batches && (
                <div className="mt-3 pl-4">
                <h4 className="font-bold">Batches</h4>
                <ul className="list-disc list-inside">
                    {variation.batches.map(batch => (
                    <li key={batch.batch_id} className="mb-2">
                    <span className="font-semibold">Batch:</span> {batch.batch_id}  
                    <br />
                    MFG: {batch.manufacturing_date} | EXP: {batch.expiry_date}  
                    <br />
          
                    {/* Show cartons if present */}
                    {batch.cartons ? (
                    <>
                    Cartons: {batch.cartons}
                    {batch.units_per_carton && batch.unit && (
                    <> × {batch.units_per_carton} {batch.unit}(s) per carton</>
                    )}
                    
                    {/* Optional derived total */}
                    {batch.units_per_carton && variation.packaging && (
                    <div className="text-sm text-gray-600">
                    Total boxes: {batch.cartons * batch.units_per_carton}
                </div>
                    )}
                    </>
                    ) : (
                    <>Quantity: {batch.quantity} {batch.unit || ''}</>
                    )}
                    </li>
                    ))}
                    </ul>
                    </div>
                    )}

            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
