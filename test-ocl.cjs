// LOAD EXACT FILE YOU HAVE
const OCL = require("./node_modules/openchemlib-extended/full.js");

console.log("OCL loaded?", typeof OCL);

// Test formula parsing
const mfA = OCL.MolecularFormula.fromString("H2O");
const mfB = OCL.MolecularFormula.fromString("CO2");

// Add them
const result = mfA.add(mfB);

console.log("H2O + CO2 =", result.toString());
console.log("Hill =", result.getHillFormula());
