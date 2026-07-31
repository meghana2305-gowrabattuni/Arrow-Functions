// 1. Arrow function that takes two parameters and returns their sum
const sum = (a, b) => a + b;

console.log(sum(10, 20)); 


// 2. Arrow function that takes a name and returns a greeting message
const greet = (name) => `Hello, ${name}!`;

console.log(greet("Meghana")); 


// 3. Arrow function that checks if a number is even
const isEven = (num) => num % 2 === 0;

console.log(isEven(8)); 
console.log(isEven(5)); 


// 4. Arrow function that checks if a number is greater than 10
const isGreaterThanTen = (num) => num > 10;

console.log(isGreaterThanTen(15)); 
console.log(isGreaterThanTen(7)); 


// 5. Arrow function that compares two strings and returns the longer string
const longerString = (str1, str2) => {
    if (str1.length > str2.length) {
        return str1;
    } else if (str2.length > str1.length) {
        return str2;
    } else {
        return "Equal length";
    }
};

console.log(longerString("JavaScript", "React")); 
console.log(longerString("HTML", "CSS")); 
console.log(longerString("Java", "Code")); 