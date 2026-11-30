/*
 * Identified Errors in Original Code:
 * // Error 1 (grade.html, Line 19): Script src pointed to "grades.js" instead of "grade.js".
 * // Error 2 (grade.html, Line 9): onsubmit="checkMark()" did not return false, causing form reload and clearing the result.
 * // Error 3 (grade.js, Line 2 & 3): Missing "=" assignment operators in let name = ... and let mark = ...
 * // Error 4 (grade.js, Line 3): Typo in closing parenthesis/quote on document.forms["gradeForm"]["mark").value;
 * // Error 5 (grade.js, Line 4): Used assignment "=" instead of strict equality "===" in if (name = "").
 * // Error 6 (grade.js, Line 7): Wrong capitalization "isNan" instead of "isNaN".
 * // Error 7 (grade.js, Line 14): Logical AND "&&" instead of OR "||" in mark < 0 || mark > 100 (impossible for a single number to be both < 0 and > 100).
 * // Error 8 (grade.js, Line 16): Missing "=" assignment operator in mark = parseInt(mark);
 * // Error 9 (grade.js, Line 23 & 24): Missing closing parenthesis ")" on else if (mark >= 50) and missing semicolon on grade = "C";
 * // Error 10 (grade.js, Line 26): Missing "=" assignment operator in grade = "F";
 * // Error 11 (grade.js, Line 28): Wrong casing "getElementByID" instead of "getElementById".
 * // Error 12 (grade.js, Line 30): British spelling "style.colour" instead of "style.color".
 * // Error 13 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A" (index 0).
 * // Error 14 (grade.js, Line 39): Broken string concatenation where "</td></tr>" was placed before tableHTML += ...
 * // Error 15 (grade.js, Line 42): Wrong casing "innerHtml" instead of "innerHTML".
 */

// Validates input and calculates student grade
function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const rawMark = document.forms["gradeForm"]["mark"].value.trim();

  // Check empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Check empty mark (Part 2 extension)
  if (rawMark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check non-numeric input
  if (isNaN(rawMark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(rawMark);

  // Check out-of-range mark (0 to 100)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Update result text and color by grade (green for A/B, orange for C, red for F)
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Display current date and time below the result
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return false;
}

// Generates a random integer from 0 to 100 into the mark input field
function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Builds and displays the grade range table for all four grades
function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark Range</th></tr></thead><tbody>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</tbody></table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}