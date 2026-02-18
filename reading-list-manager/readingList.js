const fs = require('fs');
const chalk = require('chalk');

const BOOKS_FILE = 'books.json';

// File operations

function loadBooks() {
  try {
    const dataBuffer = fs.readFileSync(BOOKS_FILE);
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (e) {
    if (e.code === 'ENOENT') {
      return [];
    } else {
      console.log(chalk.red('Error reading books.json, using empty list'));
      return [];
    }
  }
}

function saveBooks(books) {
  try {
    fs.writeFileSync(BOOKS_FILE, JSON.stringify(books, null, 2));
  } catch (e) {
    console.log(chalk.red('Error saving books:', e.message));
  }
}

// Array methods

function addBook(book) {
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

function getUnreadBooks() {
  return loadBooks().filter((book) => !book.read);
}

function getBooksByGenre(genre) {
  return loadBooks().filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase(),
  );
}

function markAsRead(id) {
  const books = loadBooks();
  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }
    return book;
  });
  saveBooks(updatedBooks);
}

function getTotalBooks() {
  return loadBooks().length;
}

function hasUnreadBooks() {
  return loadBooks().some((book) => !book.read);
}

// Display functions

function printAllBooks() {
  const books = loadBooks();
  console.log('All Books:');
  books.forEach((book, index) => {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');
    console.log(
      `${index + 1}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`,
    );
  });
}

function printSummary() {
  const books = loadBooks();
  const total = books.length;
  const readCount = books.filter((b) => b.read).length;
  const unreadCount = total - readCount;
  console.log('\n📊 SUMMARY 📊');
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.green(`Read: ${readCount}`));
  console.log(chalk.yellow(`Unread: ${unreadCount}\n`));
}

// Export functions

module.exports = {
  loadBooks,
  saveBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  getTotalBooks,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
};
