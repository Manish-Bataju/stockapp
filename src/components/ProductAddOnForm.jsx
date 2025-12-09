import React from "react";
import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import generateProductCode from "../data/Logic/generateProductCode";

const ProductAddOnFormFormik = ({ categories = [], suppliers = [], onSubmit }) => {
  return (
    <Formik
      initialValues={{
        productId: "",
        productName: "",
        productDescription: "",
        productThumbnail: "",
        status: "active",
        measurementValue: "",
        measurementUnit: "",
        basePrice: "",
        currency: "NPR",
        selectedCategory: "",
        customCategory: "",
        selectedSupplier: "",
        supplier: {
          supplierName: "",
          supplierLogo: "",
          contactName: "",
          contactRole: "",
          contactMobile: "",
          altMobile: "",
          officeEmail: "",
          officePhone: "",
          officeMobile: "",
          emergencyContact: ""
        },
        variations: []
      }}
      validationSchema={Yup.object({
        productId: Yup.string().required("Required"),
        productName: Yup.string().required("Required"),
        basePrice: Yup.number().positive().required("Required"),
      })}
      onSubmit={(values) => {
        const finalCategory =
          values.selectedCategory === "custom"
            ? values.customCategory
            : values.selectedCategory;

        const newProduct = {
          product_id: values.productId,
          category: finalCategory,
          product_name: values.productName,
          product_description: values.productDescription,
          product_thumbnail: values.productThumbnail,
          measurement: {
            value: values.measurementValue,
            unit: values.measurementUnit,
          },
          price: { currency: values.currency, amount: parseFloat(values.basePrice) },
          status: values.status,
          supplier:
            values.selectedSupplier === "custom"
              ? {
                  supplier_name: values.supplier.supplierName,
                  logo: values.supplier.supplierLogo,
                  contact_person: {
                    name: values.supplier.contactName,
                    role: values.supplier.contactRole,
                    mobile: values.supplier.contactMobile,
                    alternative_mobile: values.supplier.altMobile,
                  },
                  office_email: values.supplier.officeEmail,
                  office_phone: values.supplier.officePhone,
                  office_mobile: values.supplier.officeMobile,
                  emergency_contact: values.supplier.emergencyContact,
                }
              : { supplier_id: values.selectedSupplier },
          variations: values.variations,
          remarks: [],
        };

        onSubmit(newProduct);
      }}
    >
      {({ values }) => (
        <Form className="product-form">
          <h3>Add New Product</h3>
          <div  className="grid grid-cols-3 gap-2">
          

{/* Category */}
<label className="col-span-1 text-left">Category:</label>
<Field as="select" name="selectedCategory" className="col-span-2 border border-gray-600 rounded-md p-1">
  <option value="" >-- Select Category --</option>
  {categories.map((cat) => (
    <option key={cat} value={cat}>{cat}</option>
  ))}
  <option value="custom">Other (Add New)</option>
</Field>
{values.selectedCategory === "custom" && (
  <Field name="customCategory" placeholder="Enter New Category" />
)}

{/* Product Info */}
  <label className="col-span-1 text-left">Product ID:</label>
  <Field name={generateProductCode}  className="col-span-2 border border-gray-600 rounded-md p-1"/>

  <label className="col-span-1 text-left">Product Name:</label>
  <Field name="productName" className="col-span-2 border border-gray-600 rounded-md p-1"/>

    {/* Measurement */}
<label className="col-span-1 text-left">Measurement:</label>
<Field name="measurementValue" type="number" placeholder="measurement" className="col-span-1 border border-gray-600 rounded-md p-1"/>
<Field as="select" name="measurementUnit" className="col-span-1 border border-gray-600 rounded-md p-1">
  <option value="">-- Unit --</option>
  <option value="kg">Kg</option>
  <option value="g">Gram</option>
  <option value="l">Liter</option>
  <option value="ml">Milliliter</option>
  <option value="pcs">Pieces</option>
</Field>

{/* Price */}
<label className="col-span-1">Price:</label>
<Field name="basePrice" type="number" step="0.01" className="col-span-2 border border-gray-600 rounded-md p-1"/>

{/* Variations */}
<FieldArray name="variations">
  {({ push, remove }) => (
    <div>
      {values.variations.map((variation, index) => (
        <div key={index} className="col-span-3 ">
          <Field name={`variations.${index}.measurementValue`} placeholder="Value" />
          <Field name={`variations.${index}.measurementUnit`} placeholder="Unit" />
          <Field name={`variations.${index}.packagingForm`} placeholder="Packaging" />
          <Field name={`variations.${index}.price.amount`} placeholder="Price" />
          <Field name={`variations.${index}.quantity`} placeholder="Quantity" />
          <Field name={`variations.${index}.location`} placeholder="Location" />
          <button type="button" onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => push({
        measurementValue: "",
        measurementUnit: "",
        packagingForm: "",
        price: { currency: values.currency, amount: "" },
        quantity: "",
        location: ""
      })}>
        + Add Variation
      </button>
    </div>
  )}
</FieldArray>

{/* Description */}
<label className="col-span-1 text-left">Description:</label>
<Field as="textarea" name="productDescription" className="col-span-2"/>

{/* Supplier */}
<label>Supplier:</label>
<Field as="select" name="selectedSupplier">
  <option value="">-- Select Supplier --</option>
  {suppliers.map((sup) => (
    <option key={sup.supplier_id} value={sup.supplier_id}>
      {sup.supplier_name}
    </option>
  ))}
  <option value="custom">Other (Add New)</option>
</Field>
{values.selectedSupplier === "custom" && (
  <>
    <Field name="supplier.supplierName" placeholder="Supplier Name" />
    <Field name="supplier.supplierLogo" placeholder="Logo URL" />
    <Field name="supplier.contactName" placeholder="Contact Name" />
    <Field name="supplier.contactRole" placeholder="Role" />
    <Field name="supplier.contactMobile" placeholder="Mobile" />
    <Field name="supplier.altMobile" placeholder="Alternative Mobile" />
    <Field name="supplier.officeEmail" placeholder="Office Email" />
    <Field name="supplier.officePhone" placeholder="Office Phone" />
    <Field name="supplier.officeMobile" placeholder="Office Mobile" />
    <Field name="supplier.emergencyContact" placeholder="Emergency Contact" />
  </>
)}

<button type="submit">Save Product</button>
          </div>
         
        </Form>
      )}
    </Formik>
  );
};

export default ProductAddOnFormFormik;
