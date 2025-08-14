/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var currentSalary = startingSalary * Math.pow(1.05, experience);
var fixedSalary = currentSalary.toFixed(2);
var result2 = parseFloat(fixedSalary);
console.log(result2);
