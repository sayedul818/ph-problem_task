function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log("2020 Leap Year?:", isLeapYear(2020));
console.log("2021 Leap Year?:", isLeapYear(2021));