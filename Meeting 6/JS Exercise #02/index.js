let people = ["Greg", "Mary", "Devon", "James"]

// Array exercise

// 1

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2

people.forEach(function(person) {
  console.log(person);
});

// 3

people.shift();

// 4

people.pop();

// 5

people.unshift("Matt");

// 6

people.push("Joshua");

// 7

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break;
  }
}

// 8

let SliceFunction = people.slice(2);
console.log(SliceFunction);

// 9

people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie");  
console.log(people); 

// 10

let ConBob = people.concat("Bob");
console.log(ConBob);

// Object exercise 

// 1

programming.languages.push("Go");

// 2

programming["difficulty"] = 7;


// 3

delete programming.jokes;

// 4

programming.isFun = true;

// 5

let IteratedLanguages = programming.languages.map((lang, index) => {
  return index + " - " + lang;
});

console.lo(IteratedLanguages)