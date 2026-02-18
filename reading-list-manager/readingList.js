// Place here the file operation functions for loading and saving books
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chalk from 'chalk';
// to make sure we can read and write to books.json in the same directory as this file.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksPath = path.join(__dirname, 'books.json');

function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling
  try{
  const readBooks = fs.readFileSync(booksPath, 'utf8');
  const books = JSON.parse(readBooks);
  return Array.isArray(books) ? books : [];
  }
  catch (error) {
    console.error('Error loading books:', error.message);
    return [];
  }

}

function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    fs.writeFileSync(booksPath, JSON.stringify(books, null, 2), 'utf8');}
  catch (error) {
    /*This will occur when No write permission, Disk full, the folder is missing, File locked*/
    console.error('Error saving books:', error.message);
  }}

function addBook(book) {
  // TODO: Implement this function
  // Check for duplicate title using some()
  try{
  const books = loadBooks();
  const isDuplicate = books.some(existingBook => existingBook.title.toLowerCase() === book.title.toLowerCase());
  if (isDuplicate) {
    throw new Error('Book with this title already exists');
  }
  // Generate new ID 
  const lastBook = books[books.length - 1];
  const newId = lastBook ? lastBook.id + 1 : 1;
  const newBook = {
    id: newId,
    title: book.title,
    author: book.author,
    genre: book.genre,
    read: false
  };
  books.push(newBook);
  saveBooks(books);
  console.log('Book added successfully!');
}
  catch (error) {
    console.error('Error adding book:', error.message);
  }
}

export function getUnreadBooks() {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter(book => !book.read);
}

export function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter(book => book.genre.toLowerCase() === genre.toLowerCase());
}

export function markAsRead(id) {
  // TODO: Implement this function using map()
  const books= loadBooks();
  const bookId = Number(id);
  let found = false;
  const statusofBooks = books.map(book => {
    if (book.id === bookId) {
      found = true;
      return { ...book, read: true };
    }
    return book;
  });
   if (!found) {
    console.log('No book found with this id.');
    return;
  }
  saveBooks(statusofBooks);
}

function getTotalBooks() {
  // TODO: Implement this function using length
  const books = loadBooks();
  return books.length;
}

function hasUnreadBooks() {
  // TODO: Implement this function using some()
  const books = loadBooks();
  return books.some(book => !book.read);
}

export function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  if (books.length === 0) {
    console.log(chalk.yellow('No books in the reading list.'));
    return;
  }
  //console.log(chalk.bold('\n📚 MY READING LIST 📚\n'));
  books.forEach(book => {
    const status = book.read
      ? chalk.green('✓ Read')
      : chalk.yellow('⚠ Unread');
    console.log(
      `${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`
    );
  });

}

export function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const books = loadBooks();
  const totalBooks = books.length;
  const readBooks = books.filter(book => book.read).length;
  const unreadBooks = books.filter(book => !book.read).length;
  console.log(chalk.bold('\n📊 SUMMARY 📊\n'));
  console.log(chalk.bold(`Total Books: ${totalBooks}`));
  console.log(chalk.bold(`Read: ${readBooks}`));
  console.log(chalk.bold(`Unread: ${unreadBooks}`));
}