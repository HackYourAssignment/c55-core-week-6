// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read
import chalk from 'chalk';
import {
  printAllBooks,
  printSummary,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead
} from './readingList.js';
console.log('📚 MY READING LIST 📚\n');

// Your implementation here
printAllBooks();
printSummary();

console.log(chalk.bold('\nUnread Books:'));
const unread = getUnreadBooks();
unread.forEach(book => {
  console.log(`${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre})`);
});

const exampleId = 1;
console.log(chalk.bold(`\nMarking book ${exampleId} as read...`));
markAsRead(exampleId);