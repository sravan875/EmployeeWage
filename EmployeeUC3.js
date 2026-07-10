const prompt = require("prompt-sync")();

const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

let employeeType = Number(prompt(
`Enter Employee Type
0-Absent
1-Part Time
2-Full Time
Choice: `
));

let workingHours = 0;

if(employeeType === IS_PART_TIME){
    workingHours = PART_TIME_HOURS;
}
else if(employeeType === IS_FULL_TIME){
    workingHours = FULL_TIME_HOURS;
}

let dailyWage = workingHours * WAGE_PER_HOUR;

console.log("Daily Wage =", dailyWage);