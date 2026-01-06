const people = [
    { name: "Rohit", age: 25, gender: "male" },
    { name: "Anika", age: 22, gender: "female" },
    { name: "Sayed", age: 28, gender: "male" },
    { name: "Maya", age: 30, gender: "female" }
];

function getMaleNames(arr) {
    return arr
        .filter(person => person.gender === "male")
        .map(person => person.name);
}

const result = getMaleNames(people);
console.log(result);
