
// Rest Parameters and Spread operator

// Without rest Parameter
const f1 = (prm1, prm2, prm3) =>{
    let Parameter_array = [prm1,prm2, prm3];
    console.log(prm1,prm2,prm3);
}

f1("Alpha", "Bravo", "Charlie");

// With rest parameter ...function_parameter_array_name
function f2(...nums) {
    let value = 0;
    nums.forEach(element => {
        value += element;
    });
    return value;
}

// Spread Operator 

let arry1 = ["Word1","Word2", "Word3"]

let arry2 = [1,2,3]

// Duplicating array
let arry3 = [...arry1]; // <-- This the spread operator
console.log(arry3)

//Combining arrays

let ary1 = [9,10, 11];
let ary2 = ["a", "b","c"];

let ary1withary2 = [...ary1,...ary2];
