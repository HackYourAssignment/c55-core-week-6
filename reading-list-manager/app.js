import {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  printAllBooks,
  printSummary,
} from './readingList.js';

console.log('📚 MY READING LIST 📚\n');

printAllBooks();

addBook({ title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction' });

printSummary();

console.log('\n🔍 Fiction Books:');
getBooksByGenre('Fiction').forEach((b) =>
  console.log(`  ${b.read ? '✓' : '⚠'} ${b.title} by ${b.author}`)
);

console.log('\n📌 Unread Books:');
getUnreadBooks().forEach((b) =>
  console.log(`  - ${b.title} by ${b.author} (id: ${b.id})`)
);

markAsRead(3);

printSummary();
