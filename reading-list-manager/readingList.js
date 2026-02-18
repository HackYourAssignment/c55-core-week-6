import fs from 'node:fs';
import chalk from 'chalk';

function loadBooks() {
  try {
    const books = fs.readFileSync('books.json', 'utf8');
    return JSON.parse(books);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log('books.json not found. Creating an empty array.');
      return [];
    } else {
      console.log('Error reading books.json:', error.message);
      return [];
    }
  }
}
const books = loadBooks();

function saveBooks(books) {
  try {
    const booksArray = JSON.stringify(books, null, 2);
    fs.writeFileSync('books.json', booksArray, 'utf8');
  } catch (error) {
    console.log('Error saving books.json:', error.message);
  }
}

function addBook(book) {
  const maxId = books.reduce((max, b) => (b.id > max ? b.id : max), 0);
  const newBook = { ...book, id: maxId + 1 };
  books.push(newBook);
  saveBooks(books);
}

function getUnreadBooks() {
  const unreadBooks = books.filter((book) => !book.read);
  return unreadBooks.map((book) => book.title);
}

function getBooksByGenre(genre) {
  const booksByGenre = books.filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase()
  );
  return booksByGenre.map((book) => book.title);
}

function markAsRead(id) {
  const markRead = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }
    return book;
  });
  for (let i = 0; i < markRead.length; i++) {
    books[i] = markRead[i];
  }
  saveBooks(books);
  return books;
}

function getTotalBooks() {
  return books.length;
}

function hasUnreadBooks() {
  return books.some((book) => !book.read);
}

function printAllBooks() {
  books.forEach((book) => {
    const title = chalk.cyan(
      `${book.id}. ${book.title} by ${book.author} (${book.genre})`
    );
    if (book.read) {
      console.log(chalk.green(`${title} ✓ Read`));
    } else {
      console.log(chalk.yellow(`${title} ⚠ Unread`));
    }
  });
}

function printSummary() {
  const total = getTotalBooks();
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = getUnreadBooks().length;

  console.log(chalk.bold('\n📊 SUMMARY 📊'));
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold.green(`Read: ${readCount}`));
  console.log(chalk.bold.yellow(`Unread: ${unreadCount}`));
}

export {
  loadBooks,
  saveBooks,
  addBook,
  books,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  getTotalBooks,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
};
