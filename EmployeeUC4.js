const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

console.log("Welcome to Employee Wage Computation Program");

console.log("\nEmployee Type");
console.log("0 - Absent");
console.log("1 - Part Time");
console.log("2 - Full Time");

let employeeType = Number(prompt("Enter Employee Type: "));

let workingHours = 0;

switch (employeeType) {

    case IS_PART_TIME:
        workingHours = PART_TIME_HOURS;
        console.log("Employee is Part-Time");
        break;

    case IS_FULL_TIME:
        workingHours = FULL_TIME_HOURS;
        console.log("Employee is Full-Time");
        break;

    case IS_ABSENT:
        workingHours = 0;
        console.log("Employee is Absent");
        break;

    default:
        console.log("Invalid Employee Type");
        process.exit();
}

let dailyWage = workingHours * WAGE_PER_HOUR;

console.log("Working Hours :", workingHours);
console.log("Daily Wage    :", dailyWage);