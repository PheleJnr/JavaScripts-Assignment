const prompt = require("prompt-sync")();

let hours = Number(prompt("Enter Number Of Hours Worked: "));

let rate = Number(prompt("Enter Number Of Hourly Rate: "));

let totalPay;

if (hours <= 40) {

    totalPay = hours * rate;
    
} else {

    let regularPay = 40 * rate;
    
    let overtimeHours = hours - 40;
    
    let overtimePay = overtimeHours * rate * 1.5;
    

    totalPay = regularPay + overtimePay;
}

console.log("Your TotalPay is: " + totalPay);









