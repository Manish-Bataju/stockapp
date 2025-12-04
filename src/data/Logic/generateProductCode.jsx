import React from 'react'
import getNextSerial from './counterLogic';
import { groceryData } from '../Grocerydata';



function generateProductCode(product) {
    // Step 1: sector prefix (first 2 chars)
    const sectorPrefix = product.sector.slice(0, 2).toUpperCase();
  
    // Step 2: supplier code (first 3 chars of first word + first initial of second word)
    const supplierWords = product.supplier.supplier_name.split(" ");
    let supplierCode = "";
    if (supplierWords.length > 1) {
      const firstWord = supplierWords[0].toUpperCase();
      const firstPart =
        firstWord.length >= 3
          ? firstWord.slice(0, 3)
          : firstWord.slice(0, firstWord.length); // take 2 or 1 if shorter
  
        const secondInitial = supplierWords[1][0].toUpperCase();
  
        supplierCode = firstPart + secondInitial;
    } else {
      supplierCode = supplierWords[0].slice(0, 4).toUpperCase();
    }
  
    // Step 3: category
    const categoryCode = product.category.toUpperCase();
  
    // Step 4: serial number padded to 3 digits
    const serial = getNextSerial(product.category);

  return `${sectorPrefix}-${supplierCode}-${categoryCode}-${serial}`;
}

export default generateProductCode