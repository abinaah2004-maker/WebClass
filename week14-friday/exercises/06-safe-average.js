function average(values) {
  if (!Array.isArray(values) || values.length === 0) throw new Error("Provide a non-empty array of numbers");
  if (!values.every(Number.isFinite)) throw new Error("Every value must be a finite number");
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

try {
  console.log("Average:", average([70, 80, 90]));
  console.log("Average:", average([]));
} catch (error) {
  console.error("Input error:", error.message);
}
