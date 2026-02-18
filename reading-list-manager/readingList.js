// Place here the file operation functions for loading and saving books
import fs from 'fs';
import chalk from 'chalk';

const filePath = './books.json';

export function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling
  try {
    // ✅ If the file does not exist, return an empty array
    if (!fs.existsSync(filePath)) {
      console.log(
        chalk.yellow('⚠ books.json not found. Starting with empty list.'),
      );
      return [];
    }

    const data = fs.readFileSync(filePath, 'utf-8');

    return JSON.parse(data);
  } catch (error) {
    console.log(
      chalk.red('❌ Error loading books. Invalid JSON or file issue.'),
    );
    return [];
  }
}

export function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    const jsonData = JSON.stringify(books, null, 2);

    fs.writeFileSync(filePath, jsonData);

    console.log(chalk.green('✅ Books saved successfully!'));
  } catch (error) {
    console.log(chalk.red('❌ Error saving books to file.'));
  }
}

export function addBook(book) {
  // TODO: Implement this function
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

export function getUnreadBooks() {
  // TODO: Implement this function using filter()
  return loadBooks().filter((book) => book.read === false);
}

export function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  return loadBooks().filter((book) => book.genre === genre);
}

export function markAsRead(id) {
  // TODO: Implement this function using map()
  const books = loadBooks();

  const updated = books.map((book) =>
    book.id === id ? { ...book, read: true } : book,
  );

  saveBooks(updated);
}

export function getTotalBooks() {
  // TODO: Implement this function using length
  return loadBooks().length;
}

export function hasUnreadBooks() {
  // TODO: Implement this function using some()
  return loadBooks().some((book) => book.read === false);
}

export function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();

  console.log(chalk.bold('\n📚 MY READING LIST 📚\n'));

  books.forEach((book) => {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');

    console.log(
      `${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`,
    );
  });
}

export function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const books = loadBooks();

  const total = books.length;
  const readCount = books.filter((b) => b.read).length;
  const unreadCount = total - readCount;

  console.log(chalk.bold('\n📊 SUMMARY 📊'));
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.green(`Read: ${readCount}`));
  console.log(chalk.yellow(`Unread: ${unreadCount}\n`));
}
