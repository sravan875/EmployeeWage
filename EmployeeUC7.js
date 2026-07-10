const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

const MAX_WORKING_DAYS = 20;
const MAX_WORKING_HOURS = 100;

function getWorkingHours(employeeType) {

    switch (employeeType) {

        case IS_PART_TIME:
            return PART_TIME_HOURS;

        case IS_FULL_TIME:
            return FULL_TIME_HOURS;

        case IS_ABSENT:
            return 0;

        default:
            return -1;
    }
}

function calculateDailyWage(hours) {
    return hours * WAGE_PER_HOUR;
}

function calculateEmployeeWage() {

    let totalWorkingDays = 0;
    let totalWorkingHours = 0;
    let totalWage = 0;

    while (
        totalWorkingDays < MAX_WORKING_DAYS &&
        totalWorkingHours < MAX_WORKING_HOURS
    ) {

        totalWorkingDays++;

        console.log("\nDay :", totalWorkingDays);
        console.log("0 - Absent");
        console.log("1 - Part Time");
        console.log("2 - Full Time");

        let employeeType = Number(prompt("Enter Employee Type: "));

        let workingHours = getWorkingHours(employeeType);

        if (workingHours === -1) {
            console.log("Invalid Input");
            totalWorkingDays--;
            continue;
        }

        if (totalWorkingHours + workingHours > MAX_WORKING_HOURS) {
            workingHours = MAX_WORKING_HOURS - totalWorkingHours;
        }

        totalWorkingHours += workingHours;

        let dailyWage = calculateDailyWage(workingHours);

        totalWage += dailyWage;

        console.log("Working Hours :", workingHours);
        console.log("Daily Wage    :", dailyWage);
        console.log("Total Hours   :", totalWorkingHours);
    }

    console.log("\nTotal Working Days  :", totalWorkingDays);
    console.log("Total Working Hours :", totalWorkingHours);
    console.log("Total Wage          :", totalWage);
}

console.log("Welcome to Employee Wage Computation Program");

calculateEmployeeWage();