// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isAvailable = true;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this._books = [];
    this._checkedOut = [];
  }

  getBooks() {
    return this._books;
  }

  getCheckedOut() {
    return this._checkedOut;
  }

  addBook(book) {
    this._books.push(book);
  }

  checkoutBook(title) {
    const index = this._books.findIndex(book => book.title === title);

    if (index === -1) return false;

    const book = this._books.splice(index, 1)[0];
    book.isAvailable = false;
    this._checkedOut.push(book);
    return true;
  }

  returnBook(title) {
    const index = this._checkedOut.findIndex(book => book.title === title);

    if (index === -1) return false;

    const book = this._checkedOut.splice(index, 1)[0];
    book.isAvailable = true;
    this._books.push(book);
    return true;
  }
}

module.exports = { Book, Library };
