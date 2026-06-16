let student = {
    name: "Rahul",
    age: 21
};

// Shallow Copy
let shallowCopy = student;

shallowCopy.name = "Ravi";

console.log(student);
console.log(shallowCopy);

// Deep Copy
let person = {
    name: "John",
    age: 25
};

let deepCopy = JSON.parse(JSON.stringify(person));

deepCopy.name = "David";

console.log(person);
console.log(deepCopy);

