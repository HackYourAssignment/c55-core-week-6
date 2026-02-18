const readingList = require('./readingList');

console.log('📚 MY READING LIST 📚\n');

readingList.printAllBooks();

readingList.printSummary();

const fantasyBooks = readingList.getBooksByGenre('Fantasy');
if (fantasyBooks.length > 0) {
  console.log('\n📚 Filter: Fantasy genre 📚');
  fantasyBooks.forEach((book, index) => {
    const status = book.read ? '✓ Read' : '⚠ Unread';
    console.log(
      `${index + 1}. ${book.title} by ${book.author} (${book.genre}) ${status}`,
    );
  });
}

const unreadBooks = readingList.getUnreadBooks();
if (unreadBooks.length > 0) {
  console.log('\n📚 Filter: Unread books 📚');
  unreadBooks.forEach((book, index) => {
    console.log(
      `${index + 1}. ${book.title} by ${book.author} (${book.genre}) ⚠ Unread`,
    );
  });
}

if (unreadBooks.length > 0) {
  const bookToMark = unreadBooks[0];
  readingList.markAsRead(bookToMark.id);

  console.log(
    `\nMarked as read: ${bookToMark.title} by ${bookToMark.author} ✓`,
  );
}

readingList.printSummary();
