const { getGrade, getAverage } = require("./grade-tools");
const scores = [95, 84, 73, 61, 48];
scores.forEach((score) => console.log(score, "→", getGrade(score)));
console.log("Class average:", getAverage(scores).toFixed(1));
