import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

const { green, yellow, cyan, bold } = chalk;
const filePath = path.join(process.cwd(), 'books.json');

export function loadBooks() {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      return [];
    }

    const data = fs.readFileSync(filePath, 'utf-8');
    if (!data.trim()) return [];

    return JSON.parse(data);
  } catch (err) {
    console.error(
      chalk.red('⚠ Invalid books.json. Starting with empty array.')
    );
    return [];
  }
}

export function saveBooks(books) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2), 'utf-8');
  } catch (err) {
    console.error(chalk.red('⚠ Error saving books:', err.message));
  }
}

export function addBook(book) {
  if (!book.title || !book.author) {
    console.error(chalk.red('⚠ Book must have title and author.'));
    return;
  }

  const books = loadBooks();
  const duplicate = books.find(
    (b) => b.title.toLowerCase() === book.title.toLowerCase()
  );
  if (duplicate) {
    console.error(chalk.red(`⚠ Book "${book.title}" already exists.`));
    return;
  }

  book.id = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
  book.read = book.read ?? false;
  books.push(book);
  saveBooks(books);
  console.log(green(`✔ "${book.title}" added successfully!`));
}

export function getUnreadBooks() {
  return loadBooks().filter((b) => !b.read);
}

export function getBooksByGenre(genre) {
  return loadBooks().filter(
    (b) => b.genre.toLowerCase() === genre.toLowerCase()
  );
}

export function markAsRead(id) {
  const books = loadBooks();
  let found = false;

  const updated = books.map((b) => {
    if (b.id === id) {
      found = true;
      return { ...b, read: true };
    }
    return b;
  });

  if (!found) {
    console.error(chalk.red(`⚠ No book with id ${id}`));
    return;
  }

  saveBooks(updated);
  console.log(green(`✔ Book id ${id} marked as read.`));
}

export function getTotalBooks() {
  return loadBooks().length;
}

export function hasUnreadBooks() {
  return loadBooks().some((b) => !b.read);
}

export function printAllBooks() {
  const books = loadBooks();
  if (!books.length) {
    console.log(chalk.red('No books in library.'));
    return;
  }

  console.log(bold('\n📚 All Books:\n'));
  books.forEach((b) => {
    const status = b.read ? green('✓ Read') : yellow('⚠ Unread');
    console.log(`${cyan(b.title)} by ${b.author} (${b.genre}) ${status}`);
  });
}

export function printSummary() {
  const books = loadBooks();
  const total = books.length;
  const readCount = books.filter((b) => b.read).length;
  const unreadCount = books.filter((b) => !b.read).length;

  console.log(bold('\n📊 SUMMARY 📊\n'));
  console.log(bold(`Total Books: ${total}`));
  console.log(bold.green(`Read: ${readCount}`));
  console.log(bold.yellow(`Unread: ${unreadCount}`));
}
