let fullName = "Don Noah"; // Camel case
let full_Name = "Don Noah"; // Snake case
let FullName = "Don Noah"; // Pascal case

// Tipe data
console.log("String FullName:",FullName); 

const gender = "male"; // String
let age = 30; // Number Integer
let weight = 90.6; // Number Float
let isMarried = false; // Boolean
let grade = null // null
let address // undefined

console.log("Gender string variable:", gender, age, weight, isMarried, grade, address);

// Operators
// Arithmetic Operators (+,-,*,/,**)
let bil1 = 20;
let bil2 = 5;

console.log(bil1 + bil2);
console.log(bil1 - bil2);
console.log(bil1 * bil2);
console.log(bil1 / bil2);
console.log(bil1 ** bil2);


// MINI EXERCISE
let PHI = 3.14;
let radius = 30;

console.log(PHI * radius * radius);

// Assignment operator (=,+=,-=,*=,/=)

let bilangan = 5;
bilangan = bilangan + 10
bilangan += 5
console.log(bilangan);

// String Operator (+) Concatination
let firstName = "J"
let lastName = "S"

let Full_Name = firstName + lastName;

// Relational Operator (== (cek nilai), === (cek nilai dan data), >, < , >=,<=, !=)
let bil4 = 10
let bil5 = 20
let bil6 = "10"

console.log(bil4 == bil6)
console.log(bil4 === bil6)

// Logical Operator (&&, ||, !)
console.log(true && true);
console.log(true && false);
console.log(false && false);

// Ternary Operator (? :)
let Age = 16
let isEligible = Age >= 17 ? "Bisa buat KTP":"Belum bisa buat KTP"

// Mini exercise 2 (BMI)

W = 57
H = 170
BMI =  W / H * H 
BMI_Ob = BMI > 25 ? "Berat badan anda termasuk kelebihan berat badan":"Berat badan anda termasuk normal"
console.log("BMI:", BMI,"\n" )