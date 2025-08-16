// // 1- Write a program that allow to user enter number then printit
// function enterNumber() {
//     var x = Number(window.prompt("Enter your number:"));
//     // if (x === null) {
//     //     alert("Please enter a valid number.");
//     //     console.log("Invalid input. Please enter a valid number.");
// // } else
// if (x !== x) {
//         console.log(x);
//         alert("plz enter a valid number");
//     } else {
//         console.log(x);
//         alert("You entered: " + x);
//     }
// }
// enterNumber();

// 2- Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no
// function enterNumber() {
//     var x = Number(window.prompt("enter your number"));
//     if (x % 3 ===0  && x % 4===0 ) {لا
//         window.alert("yes");
//     }
//     else {
//         window.alert("no");
//     }
// }
// enterNumber();

// 3- Write a program that allows the user to insert 2 integers then print the max
// function checkMaxNumber() {
//   var x = Number(window.prompt("enter first number"));
//   var y = Number(window.prompt("enter second number"));
//   if (x > y) {
//     window.alert("Max Numner"+ x);
//   } else if (y > x) {
//     window.alert("Max Number"+ y);
//   }
// }
// checkMaxNumber();b

// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.
// function enternumber(){
//     var x = Number(window.prompt("enter number"));
//     if (x >= 0) {
//         window.alert("positive");
//     }
//     else {
//         window.alert ("negative");
//     }
// }
// enternumber();

// 5- Write a program that take 3 integers from user then print the max element
// and the min element.
// function checkMaxAndMinNumber() {
//     var x = Number(window.prompt("enter first numner"));
//     var y = Number(window.prompt("enter second numner"));
//     var z = Number(window.prompt("enter third numner"));

//     if (x >= y && x >= z) {
//         window.alert("MaxNumber" + x);
//     }
//     else if (y >= x && y >= z) {
//         window.alert("MaxNumber" + y);
//     }
//     else {
//         window.alert("MaxNumber" + z);
//     }

//     if (x <= y && x <= z) {
//         window.alert("MinNumber" + x);
//     }
//     else if (y <= x && y <= z) {
//         window.alert("MinNumber" + y);
//     }
//     else {
//         window.alert('MinNumber' + z)
//     }
// }
// checkMaxAndMinNumber();

// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd
// function enterNumber() {
//     var x = Number(window.prompt("Enter Number"));
//     if (x % 2 === 0) {
//         window.alert("even");
//     }
//     else {
//         window.alert("odd");
//     }
// }
// enterNumber();

// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant
// function enterChars() {
//     var x = window.prompt("Enter Chars");
//     if (x === "a" || x==="e" || x==="i" || x==="o" || x==="u") {
//         window.alert("Vowel");
//     }
//     else {
//         window.alert("Consonant");
//     }
// }
// enterChars();

// 9- Write aprogram that allows user to insert integer then print all numbers between 1 to
// that’s number
// function enterNumber() {
//     var x = Number(window.prompt("Enter Number"));
//     for (var n = 1; n <= x; n += 1){
//         console.log(n);
//     }
// }
// enterNumber();

// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.
// function mltuiPly() {
//     var x = Number(window.prompt("Enter Number"));
//     for (var i = 1; i <= 12; i++){
//         console.log(x*i);
//     }
// }
// mltuiPly();

// 11- Write a program that allows to user to insert number then print all even numbers
// between 1 to this number
// function enterNumber() {
//     var x = Number(window.prompt("Enter Number"));
//     for (var i = 1; i <= x; i++) {
//         if (i % 2 === 0) {
//             console.log(i)
//         }
//     }
// }
// enterNumber();

// 12 - Write a program that take two integers then print the power;
// function powerYourNumber() {
//     var x = Number(window.prompt("Enter Your Number"));
//     var y = Number(window.prompt("Enter Power Number"));
//     window.alert(x ** y);
// }
// powerYourNumber();

// 13- Write a program to enter marks of five subjects and calculate total, average and
// percentage.
// function clcYourMarks() {
//     var totalMarks = 0;
//     var subjectCount = 5;
//     var maxMarksPerSubject = 100;

//     for (var i = 1; i <= subjectCount; i++) {
//         var marks = Number(window.prompt(`Enter Marks For Subject ${i}`));

//         if (marks === null || marks === "" || marks !== marks || marks < 0 || marks > maxMarksPerSubject)
//         {
//             window.alert("Please enter marks between 0 and " + maxMarksPerSubject);
//             console.log("Please enter marks between 0 and " + maxMarksPerSubject);
//             return;
//         }
//         totalMarks += marks;
//     }
//     var averageMarks = totalMarks / subjectCount;
//     var percentage = (totalMarks / (subjectCount * maxMarksPerSubject)) * 100;

//     console.log("Total Marks=" + totalMarks);
//     console.log("AverageMark=" + averageMarks);
//     console.log("Percentage= " + percentage +"%")

// }
// clcYourMarks();

// 14-Write a program to input month number and print number of days in that
// month.
// function enterMonthNumber() {
//     var month = Number(window.prompt("Enter Month Number"));
//     if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12 ) {
//       window.alert("Days in Month: 31");
//     }
//     else if (month === 4 || month === 6 || month === 9 || month === 11) {
//         window.alert("Days in Month: 30 ")
//     }
//     else if (month === 2) {
//     window.alert("Days in Month: 28");
//     }
//     else {
//     window.alert("Please enter a valid month number");
//     }
// }
// enterMonthNumber();

// 15- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
// function knowYourGrade() {
//     var subjectCount = 5;
//     var maxPersubject = 100;
//     var totalMax = subjectCount * maxPersubject;

//     var p = +window.prompt("Entery Physics marks");
//     var chemistry = +window.prompt("Entery chemisty marks");
//     var b = +window.prompt("Entery biology marks");
//     var m = +window.prompt("Entery mathmatics marks");
//     var computer = +window.prompt("Entery Computer marks");

//     var totalmarks = p + chemistry + b + m + computer;
//     var percentage = (totalmarks / totalMax) * 100;

//     window.alert("Total Marks: " + totalmarks);
//     window.alert("Percentage: " + percentage + "%");

//      if (percentage >= 90) {
//        window.alert("Grade A");
//      } else if (percentage >= 80) {
//        window.alert("Grade B");
//      } else if (percentage >= 70) {
//        window.alert("Grade C");
//      } else if (percentage >= 60) {
//        window.alert("Grade D");
//      } else {
//        window.alert("Grade F");
//     }

// }
// knowYourGrade();

// 15- Write a program to print total number of days in month
// function checkDaysOfMonth() {
//   var month = window.prompt("Enter the month name:");

//   switch (month) {
//     case "January":
//     case "March":
//     case "May":
//     case "July":
//     case "August":
//     case "October":
//     case "December":
//       window.alert("Days in Month: 31");
//       break;

//     case "April":
//     case "June":
//     case "September":
//     case "November":
//       window.alert("Days in Month: 30");
//       break;

//     case "February":
//       window.alert("Days in Month: 28 or 29 (leap year)");
//       break;

//     default:
//       window.alert("Please enter a valid month name.");
//   }
// }
// checkDaysOfMonth();

// 16- Write a program to check whether an alphabet is vowel or consonant
// function checkVowelOrConsonant() {
//     var x = window.prompt("Enter Alphabet");

//     switch (x) {
//         case "a":
//         case "e":
//         case "i":
//         case "o":
//         case "u":
//             window.alert("Vowel");
//             break;
//         default:
//             window.alert("consonant")
//     }
// }
// checkVowelOrConsonant();

// 17- Write a program to find maximum between two numbers
// function checkMaxNumber() {
//     var x = +window.prompt("Enter First Number");
//     var y = +window.prompt("Enter Second Number");

//     switch (true) {
//         case x > y: window.alert("MaxNumber= " + x);
//             break;
//         case x === y: window.alert("Numbers Are Equal");
//             break;
//         default:
//             window.alert("MaxNumber= " + y);
//     }
// }
// checkMaxNumber();

// 18- Write a program to check whether a number is even or odd
// function checkIfNumberOdd() {
//   var x = +window.prompt("Enter Number");

//     switch (true) {
//         case x % 2 === 0:
//             window.alert("Even")
//             break;
//         default:
//             window.alert("Odd")
//     }
// }
// checkIfNumberOdd();

// 19- Write a program to check whether a number is positive or negative or zero
// function checkNumber() {
//     var x = +window.prompt("Enter Number");
//     switch (true) {
//         case x > 0:
//             window.alert("Positive");
//             break;
//         case x === 0:
//             window.alert("YourNumberis Zero");
//             break;
//         default:
//             window.alert("negative");
//      }
// }
// checkNumber();

// 20- Write a program to create Simple Calculator
// function simpleCalculator() {
//   var x = +window.prompt("Enter first number");
//   var operator = window.prompt("Enter operator (+, -, *, /)");
//   var y = +window.prompt("Enter second number");

//   switch (operator) {
//     case "+":
//       window.alert("Result = " + (x + y));
//       break;

//     case "-":
//       window.alert("Result = " + (x - y));
//       break;

//     case "*":
//       window.alert("Result = " + x * y);
//       break;

//     case "/":
//       if (y === 0) {
//         window.alert("Cannot divide by zero!");
//       } else {
//         window.alert("Result = " + x / y);
//       }
//       break;

//     default:
//       window.alert("Invalid operator");
//   }
// }

// simpleCalculator();
