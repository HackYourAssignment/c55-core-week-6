// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read
// Your implementation here

import {
  printAllBooks,
  printSummary,
  addBook,
  getUnreadBooks,
  markAsRead,
} from './readingList.js';

console.log('📚 MY READING LIST 📚\n');

printAllBooks();
console.log('\n⚠️ UNREAD BOOKS:\n');
const unreadBooks = getUnreadBooks();

unreadBooks.forEach((book) => {
  console.log(`- ${book.title} by ${book.author}`);
});
console.log('\n➕ Adding a new book...\n');

addBook({
  id: Date.now(), // unique id
  title: 'The Catcher in the Rye',
  author: 'J.D. Salinger',
  genre: 'Fiction',
  read: false,
});

console.log('\n✅ Marking book with ID 1 as read...\n');

markAsRead(1);
printSummary();
