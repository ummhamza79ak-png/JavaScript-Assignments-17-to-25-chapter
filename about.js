PDF17Answers="to PDF 20 ANSWERS"
let multiarray=[];
console.log("Empty Multidimensional Array:");
console.log(multiarray);

let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1],
    ];

console.log("Matrix:");    
console.log(matrix);
console.log("Counting from 1 to 10:");
for (let i = 1; i <= 10; i++) {
console.log(i);
}

let number = parseInt(prompt("Enter the number to print its multiplication table:"));
let length = parseInt(prompt("Enter the length of the table:"));
for (let i = 1; i <= length; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
document.writeln(fruits[i] + "<br>");
}

document.writeln("<br>");
for (let i = 0; i < fruits.length; i++) {
document.writeln("Element at index " + i + " is " + fruits[i] + "<br>");
}

 document.writeln("<b>Counting:</b> ");
for (let i = 1; i <= 15; i++) {
document.writeln(i + " ");
}
document.writeln("<br><br>");
document.writeln("<b>Reverse Counting:</b> ");
for (let i = 10; i >= 1; i--) {
document.write(i + " ");
}
document.writeln("<b>Even:</b> ");
for (let i = 0; i <= 20; i += 2) {
document.writeln(i + " ");
}
document.writeln("<br><br>");

document.writeln("<b>Odd:</b> ");
for (let i = 1; i < 20; i += 2) {
document.writeln(i + " ");
}
document.writeln("<br><br>");

document.writeln("<b>Series:</b> ");
for (let i = 2; i <= 20; i += 2) {
document.writeln(i + "k ");
}
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
userItem = userItem.toLowerCase();
let found = false;
for (let i = 0; i < A.length; i++) {
        if (A[i] === userItem) {
            document.writeln(userItem + " is <b>available</b> at index " + i + " in our bakery");
            found = true;
            break;
        }
}
if (!found) {
        document.writeln("We are sorry. " + userItem + " is <b>not available</b> in our bakery");
}
let a = [24, 53, 78, 91, 12];

let largest = A[0]
for (let i = 1; i < A.length; i++) {
        if (A[i] > largest) {
            largest = A[i];
        }
}

document.writeln("Array items: " + A + "<br><br>");
document.writeln("The largest number is: " + largest);