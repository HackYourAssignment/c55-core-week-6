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
  addBook,
  books,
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
const newBook = addBook({
  title: 'The Catcher in the Rye',
  author: 'J.D. Salinger',
  genre: 'fiction',
  read: false,
});
console.log('New Book Added!)');
console.log('Current Library:', books);
console.log(chalk.bold('\nAfter marking new book as read:'));
markAsRead(6);
printAllBooks();
