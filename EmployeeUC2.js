const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PRESENT = 1;

const WAGE_PER_HOUR = 20;
const FULL_DAY_HOURS = 8;

let attendance = Number(prompt("Enter Attendance (0-Absent, 1-Present): "));

let dailyWage = 0;

if (attendance === IS_PRESENT) {
    dailyWage = WAGE_PER_HOUR * FULL_DAY_HOURS;
}

console.log("Daily Wage =", dailyWage);