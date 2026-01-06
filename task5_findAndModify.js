const persons = [
    { name: "Rohit", age: 25 },
    { name: "Sayed", age: 28 },
    { name: "Anika", age: 22 }
];

function updateAgeByName(arr, name, newAge) {
    const person = arr.find(p => p.name === name);
    if(person) person.age = newAge;
    return arr;
}

console.log("Updated Age:", updateAgeByName(persons, "Sayed", 30));
