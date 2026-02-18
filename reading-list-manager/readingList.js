// Place here the file operation functions for loading and saving books
import fs from 'node:fs';
import chalk from 'chalk';

function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling

  try {
    if (!fs.existsSync('books.json')) {
      return [];
    }
    const data = fs.readFileSync('books.json', 'utf8');
    if (!data.trim()) {
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    console.log(chalk.red('Error loading books.json - using empty list'));
    return [];
  }
}
function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    fs.writeFileSync('books.json', JSON.stringify(books, null, 2), 'utf8');
  } catch (error) {
    console.log(chalk.red('Error saving books.json'));
  }
}

function addBook(book) {
  // TODO: Implement this function
  const books = loadBooks();
  const nextId = books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1;
  const newBook = { id: nextId, read: false, ...book };
  books.push(newBook);
  saveBooks(books);
  console.log(chalk.green('Added book:'), chalk.cyan(newBook.title));
}

function getUnreadBooks() {
  // TODO: Implement this function using filter()
  return loadBooks().filter((book) => !book.read);
}

function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  return loadBooks().filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase(),
  );
}

function markAsRead(id) {
  // TODO: Implement this function using map()
  const books = loadBooks();
  const updated = books.map((book) =>
    book.id === id ? { ...book, read: true } : book,
  );
  saveBooks(updated);
  console.log(chalk.green(`Book ${id} marked as read`));
}

function getTotalBooks() {
  // TODO: Implement this function using length
  return loadBooks().length;
}

function hasUnreadBooks() {
  // TODO: Implement this function using some()
  return loadBooks().some((book) => !book.read);
}

function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  console.log(chalk.bold('\n📚 MY READING LIST 📚\n'));
  console.log('All Books:');

  books.forEach((book, index) => {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');

    console.log(
      `${index + 1}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`,
    );
  });
}

function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const books = loadBooks();
  const total = books.length;
  const readCount = books.filter((b) => b.read).length;
  const unreadCount = total - readCount;

  console.log(chalk.bold('\n📊 SUMMARY 📊'));
  console.log(chalk.bold('Total Books:'), total);
  console.log(chalk.bold('Read:'), readCount);
  console.log(chalk.bold('Unread:'), unreadCount);
}
export {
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
