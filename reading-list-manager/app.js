// This is the entrypoint for your application.
// node app.js

// Your implementation here

import chalk from 'chalk';

import {
  loadBooks,
  printAllBooks,
  printSummary,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  addBook,
} from './readingList.js';

// 1. Load books on startup
loadBooks();
console.log('📚 MY READING LIST 📚\n');

// 2. Display all books
printAllBooks();

// 3. Show summary statistics
printSummary();

// 4. 4. Add example of filtering by genre or read/unread status
console.log(chalk.bold('\n📖 Unread Books:'));
const unread = getUnreadBooks();
console.log(unread);

console.log(chalk.bold('\n🔍 Sci-Fi Books:'));
const scifi = getBooksByGenre('Sci-Fi');
console.log(scifi);

