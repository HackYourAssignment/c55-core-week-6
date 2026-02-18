import {
    printAllBooks,
    printSummary,
    getBooksByGenre,
    markAsRead,
} from './readingList.js';
// TODO: Implement the main application logic here
// 1. Load books on startup

// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

// Your implementation here
printAllBooks();
printSummary();

console.log('\nGet books by genre:', getBooksByGenre('Fantasy'));

console.log('\nReading update:');
markAsRead(2);
