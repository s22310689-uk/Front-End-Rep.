let numbers = [1,2,3,4,5]
let day = 1 
let temp_c = 38
let gr = 85

// Conditional and Looping in JS

// 1. Conditions

// if and else

if (temp_c >= 37) {
    console.log("Current temperature is hot"
    )}

else {
    console.log("Current temperature is NOT hot")
}

// else if

if (gr >= 91 && gr <= 100) {
    console.log("Grade: A")
}

else if (gr >= 81 && gr <= 90) {
    console.log("Grade: B")
}

// switch and case

// checks variable "day" value
switch(day) {
    case 1: // Means if the value of days is 1
    console.log("Today is Sunday")
    break
    case 2: // Means if the value of days is 2
    console.log("Today is Monday")
    break
    default: // Sets default
    console.log("Invalid input")
    break
}

// 2. Looping
console.log("Looping")
// The loop executes up to 10 times with value starting from "0"
for (let i = 0; i < 10; i++) {
    console.log(i);
}

// Looping with array
console.log("Values in numbers array:")
for (i=0;i < numbers.length; i++) {
    console.log(numbers[i])
}

// 3. Functions

// forEach()

