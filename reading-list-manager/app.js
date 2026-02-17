// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

console.log('📚 MY READING LIST 📚\n');

// Your implementation here
import {
  printAllBooks,
  printSummary,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
} from './readingList.js';
import chalk from 'chalk';

console.log('All Books:');
printAllBooks();
printSummary();

console.log(chalk.bold('\nUnread books:'));
console.log(getUnreadBooks());
console.log(chalk.bold('\nBooks by genre (fiction):'));
console.log(getBooksByGenre('fiction'));
markAsRead(1);
console.log(chalk.bold('\nAfter marking book 4 as read:'));
markAsRead(4);
printAllBooks();
