const prompt = require("prompt-sync")();

const attendancePercentage = Number(prompt("Enter Your Attendance Percentage: "));

const averageScores = Number(prompt("Enter Your Average Score: "));

let result;

if (averageScores >= 75 && attendancePercentage >= 75) {

    result = "Eligible for Exam";
    
} else {

    result = "Not Eligible for Exams";
    
}


console.log(result);



