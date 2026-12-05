//Question 1
// var name = prompt("Enter your name:");
// var age = Number(prompt("Enter your age:"));
// var birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


//Question 2
// var egp = Number(prompt("Enter amount in EGP:"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD");
// console.log(egp + " EGP = €" + eur.toFixed(2) + " EUR");
// console.log(egp + " EGP = £" + gbp.toFixed(2) + " GBP");


// Question 3
// var num = Number(prompt("Enter a number:"));

// if (num % 2 == 0) {
//     console.log("Even Number");
// } else {
//     console.log("Odd Number");
// }


//  Question 4
// var hour = 14;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }


//  Question 5
// var score1 = Number(prompt("Enter first score:"));
// var score2 = Number(prompt("Enter second score:"));
// var score3 = Number(prompt("Enter third score:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + " Pass");
// } else {
//     console.log("Average: " + average.toFixed(2) + " Fail");
// }


// Question 6
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator:");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;

//     case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         result = num1 / num2;
//         break;

//     default:
//         console.log("Invalid operator");
// }

// if (result !== undefined) {
//     console.log(result);
// }


//  Question 7
// var num = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


//  Question 8
// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }


// Question 9
// var result = 1;

// for (var i = 5; i >= 1; i--) {
//     result = result * i;
// }

// console.log(result);


//  Question 10
// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);


//  Question 11
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping:");
// console.log("num1 = " + num1);
// console.log("num2 = " + num2);


//  Question 12
// var age = Number(prompt("Enter your age:"));
// var hasTicket = prompt("Do you have a ticket?");

// var accessGranted = age >= 18 || hasTicket == "yes";

// console.log("Access granted: " + accessGranted);


//  Question 13
// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));

// var largest;

// if (a > b) {
//     if (a > c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b > c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }

// console.log("Largest number is: " + largest);


//  Question 14
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular;
// var overtime;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular);
// console.log("Overtime: $" + overtime);
// console.log("Total: $" + total);


// Question 15
// var weight = Number(prompt("Enter your weight in kg:"));
// var height = Number(prompt("Enter your height in meters:"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2));
// console.log(category);


// Question 16
// var amount = Number(prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount);
// console.log("Tax: $" + tax);
// console.log("Discount: $" + discount);
// console.log("Final: $" + finalPrice);


//  Question 17
// var operation = Number(prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"));

// var currentBalance = 500;

// switch (operation) {
// case 1:
// console.log("Your balance is: $" + currentBalance);
// break;

// case 2:
// var withdraw = Number(prompt("Enter amount to withdraw:"));
// currentBalance = currentBalance - withdraw;
// console.log("New balance: $" + currentBalance);
// break;

// case 3:
// var deposit = Number(prompt("Enter amount to deposit:"));
// currentBalance = currentBalance + deposit;
// console.log("New balance: $" + currentBalance);
//  break;
// default:
// console.log("Invalid operation");
// }


// Question 18
// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
// console.log("FizzBuzz");

//     } else if (i % 3 == 0) {
//         console.log("Fizz");

//     } else if (i % 5 == 0) {
//         console.log("Buzz");

//     } else {
//         console.log(i);
//     }
// }


//  Question 19
// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {

//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }


// Question 20
// var num = prompt("Enter a number:");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);