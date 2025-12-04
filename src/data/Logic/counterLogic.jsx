import React from 'react'
import { groceryData } from '../Grocerydata';

// Global counters per category
   const categoryCounters = {};

// Counter logic
function getNextSerial(category) {
  // Initialize if not present
  if (!categoryCounters[category]) {
    categoryCounters[category] = 0;
  }

  // Increment
  categoryCounters[category] += 1;
 
  return categoryCounters[category].toString().padStart(3, "0");
}

export default getNextSerial