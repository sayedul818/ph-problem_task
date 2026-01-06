const books = [
    { title: "Book One", author: "Author A", year: 2010 },
    { title: "Book Two", author: "Author B", year: 2015 },
    { title: "Book Three", author: "Author C", year: 2020 }
];

function getBookTitles(arr) {
    return arr.map(book => book.title);
}

console.log("Book Titles:", getBookTitles(books));
