
let students = ["John", "Jane","Jack"]

let John = ["John", 30, true]

let employees = new Array("John", "Jane","Jack")

// Showing all values of array 
console.log(students)
// Showing only a specific value on an array
console.log(students[1])
// Showing how many values that is in an array
console.log(students.length) 

// Array method
let an_array = [1,2,3, false, "string"]

// toString() - Convert array values to string
console.log(an_array.toString())

// join() - Same with toString() only adds a seperator
console.log(an_array.join())

// pop()
an_array.pop()

// push() - adds another value that will be placed as last
an_array.push(true)

// shift() - 
an_array.shift()

// unshift() - adds another value that will be placed as first
an_array.unshift("BLANK")
console.log(an_array)
// splice()
an_array.splice(3,0,4);
console.log(an_array)
an_array.splice(5,1, "Hello World")
// slice() - Takes a value from another array
let new_array = Array.slice(7,9)
console.log(new_array)

// concat() - Joins two arrays into a single one

let concatArray = an_array.concat(new_array)
let numarr1 = [8,9,10]
let numarr2 = [11,12,13]
let numarr3 = [14,15,16]