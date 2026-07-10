const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PRESENT = 1;

let attendance = Number(prompt("Enter Attendance (0-Absent, 1-Present): "));

if (attendance === IS_PRESENT) {
    console.log("Employee is Present");
} else {
    console.log("Employee is Absent");
}