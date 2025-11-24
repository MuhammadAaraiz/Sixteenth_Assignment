// Question 1
// let emptyArray = [[], []]

// Question 2
// let arr = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]]


// Question 3
// for (i = 1; i <= 10; i++) {
//     console.log(i)
// }

// Question 4
// let tableNum = +prompt("Enter the Number of the table")
// let tableLength = +prompt("Enter the length of the table ")

// for (let i = 1; i <= tableLength; i++) {
//     document.writeln(`${tableNum} x ${i} = ${tableNum * i} <br>`)
// }


// Question 5
// let fruits = ["Apple", "Banana", "Mango", "Orange", "Strawberry"]
// for (let i = 0; i < fruits.length; i++) {
//     console.log(`Element at index ${i} is ${fruits[i]}`)
// }

// Question 6
// A
// document.writeln("<h3>Counting :</h3>");
// for (let i = 1; i <= 15; i++) {
//     document.writeln(`${i},`)
// }

// // B
// document.writeln("<h3>Reverse counting:</h3>");
// for (let i = 10; i >= 1; i--) {
//     document.writeln(`${i},`)
// }


// // C
// document.writeln("<h3>Even:</h3>");
// for (let i = 0; i <= 20; i += 2) {
//     document.writeln(`${i},`)
// }

// // D

// document.writeln("<h3>Odd:</h3>");
// for (let i = 1; i <= 19; i += 2) {
//     document.writeln(`${i},`)
// }

// // E
// document.writeln("<h3>Series:</h3>");
// for (let i = 2; i <= 20; i += 2) {
//     document.writeln(`${i}k,`)
// }


// Question 7

// let arr = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery, What do you want sir/ma'am?").toLowerCase();
// let foundIndex = -1;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i].toLowerCase() === userInput) {
//         foundIndex = i
//         break;
//     }
// }
// if (foundIndex !== -1) {
//     document.writeln(`${arr[foundIndex]} is available at index ${foundIndex} in our bakery`)

// } else {
//     document.writeln("We are sorry, " + userInput + " is not available in our bakery.");
// }

// Question 8
// let arr = [24, 53, 78, 91, 12]
// let largest = 0;
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }
// }
// document.writeln(`Array items: ${arr} <br>`);
// document.writeln(`The largest number is: ${largest}`);



// Question 9
// let arr = [24, 53, 78, 91, 12]
// let smallest = arr[0];
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }
// document.writeln(`Array items: ${arr} <br>`);
// document.writeln(`The smallest number is: ${smallest}`);


// Question 10
// for (let i = 5; i <= 100; i += 5) {
//     console.log(i)
// }


