const fs = require('fs');
const chalk = require('chalk');

function loadBooks() {
    try{
        const dataBuffer = fs.readFileSync('books.json');
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        console.log(chalk.red('Error loading books. starting with an empty list.'));
        return [];
    }
}

function saveBooks(books) {
    try {
        const dataJSON = JSON.stringify(books, null, 2);
        fs.writeFileSync('books.json', dataJSON);
    } catch (error) {
        console.log(chalk.red('Error saving books.'));
    }
}
const books = loadBooks();
console.log(books);


function addBook(book) {
  const books = loadBooks();

  books.push(book);

  saveBooks(books);

  console.log(chalk.green('Book added successfully!'));
}

function getUnreadBooks() {
  const books = loadBooks();

  return books.filter((book) => book.read === false);
}

function getBooksByGenre(genre) {
  const books = loadBooks();

  return books.filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase()
  );
}

function markAsRead(id) {
  const books = loadBooks();

  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }
    return book;
  });

  saveBooks(updatedBooks);

  console.log(chalk.green('Book marked as read!'));
}

function getTotalBooks() {
  const books = loadBooks();
  return books.length;
}

function hasUnreadBooks() {
  const books = loadBooks();

  return books.some((book) => book.read === false);
}
addBook({
  id: 6,
  title: 'Clean Code',
  author: 'Robert C. Martin',
  genre: 'Programming',
  read: false
});

function printAllBooks() {
  const books = loadBooks();

  console.log(chalk.bold('\n📚 MY READING LIST 📚\n'));

  if (books.length === 0) {
    console.log(chalk.yellow('No books found.\n'));
    return;
  }

  books.forEach((book) => {
    const title = chalk.cyan(book.title);

    const status = book.read
      ? chalk.green('✓ Read')
      : chalk.yellow('⚠ Unread');

    console.log(
      `${book.id}. ${title} by ${book.author} (${book.genre}) ${status}`
    );
  });

  console.log(); 
}

function printSummary() {
  const books = loadBooks();

  const total = books.length;
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = books.filter((book) => !book.read).length;

  console.log(chalk.bold(' SUMMARY '));
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold(`Read: ${readCount}`));
  console.log(chalk.bold(`Unread: ${unreadCount}\n`));
}
printAllBooks();
printSummary();