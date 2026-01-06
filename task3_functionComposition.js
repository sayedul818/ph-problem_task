function square(x) { return x * x; }
function double(x) { return x * 2; }
function addFive(x) { return x + 5; }

function composedFunction(x) {
    return addFive(double(square(x)));
}

console.log("Composed Function Result (input 3):", composedFunction(3));
