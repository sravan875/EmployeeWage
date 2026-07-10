const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const WORKING_DAYS = 20;

let totalWage = 0;

console.log("Welcome to Employee Wage Computation Program");

for (let day = 1; day <= WORKING_DAYS; day++) {

    console.log("\nDay :", day);
    console.log("0 - Absent");
    console.log("1 - Part Time");
    console.log("2 - Full Time");

    let employeeType = Number(prompt("Enter Employee Type: "));

    let workingHours = 0;

    switch (employeeType) {

        case IS_PART_TIME:
            workingHours = PART_TIME_HOURS;
            break;

        case IS_FULL_TIME:
            workingHours = FULL_TIME_HOURS;
            break;

        case IS_ABSENT:
            workingHours = 0;
            break;

        default:
            console.log("Invalid Input");
            day--;
            continue;
    }

    let dailyWage = workingHours * WAGE_PER_HOUR;

    totalWage += dailyWage;

    console.log("Working Hours :", workingHours);
    console.log("Daily Wage    :", dailyWage);
}

console.log("\nTotal Monthly Wage =", totalWage);