function getGrade(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new Error("Score must be between 0 and 100");
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function getAverage(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0 || !numbers.every(Number.isFinite)) throw new Error("Provide a non-empty array of numbers");
  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
}

module.exports = { getGrade, getAverage };
