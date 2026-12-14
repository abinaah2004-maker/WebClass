const fs = require("node:fs/promises");
const path = require("node:path");

function validateStudents(input) {
  const students = Array.isArray(input) ? input : input?.students;
  if (!Array.isArray(students) || students.length === 0) {
    throw new Error("The JSON file must contain a non-empty students array.");
  }

  const seen = new Set();
  return students.map((student, index) => {
    const name = typeof student?.name === "string" ? student.name.trim() : "";
    const score = student?.score;
    if (!name) throw new Error(`Student ${index + 1} needs a name.`);
    if (seen.has(name.toLowerCase())) throw new Error(`Duplicate student name: ${name}`);
    if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100) {
      throw new Error(`Score for ${name} must be a number from 0 to 100.`);
    }
    seen.add(name.toLowerCase());
    return { name, score, grade: gradeFor(score) };
  });
}

function gradeFor(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

async function main() {
  const inputPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, "students.json");
  const outputPath = path.resolve(process.argv[3] || "grades-report.json");

  try {
    const raw = await fs.readFile(inputPath, "utf8");
    const students = validateStudents(JSON.parse(raw));
    const average = students.reduce((sum, student) => sum + student.score, 0) / students.length;
    const report = {
      generatedAt: new Date().toISOString(),
      studentCount: students.length,
      classAverage: Number(average.toFixed(2)),
      students
    };

    await fs.writeFile(outputPath, JSON.stringify(report, null, 2) + "\n", "utf8");
    console.table(students);
    console.log(`Class average: ${report.classAverage}`);
    console.log(`Saved ${students.length} records to ${outputPath}`);
  } catch (error) {
    console.error(`Grade report failed: ${error.message}`);
    process.exitCode = 1;
  }
}

main();
