import fs from 'node:fs';
import chalk from 'chalk';
// Place here the file operation functions for loading and saving books

function loadBooks() {
    // TODO: Implement this function
    // Read from books.json

    // Handle missing file (create empty array)
    // Handle invalid JSON (notify user, use empty array)
    // Use try-catch for error handling
    try {
        const data = fs.readFileSync('books.json', 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.log('Could not load books. Using empty list.');
        return [];
    }
}

function saveBooks(books) {
    // TODO: Implement this function
    // Write books array to books.json
    // Use try-catch for error handling
    try {
        fs.writeFileSync('books.json', JSON.stringify(books, null, 2));
    } catch (error) {
        console.log(chalk.red('Error saving books:', error.message));
    }
}

function addBook(book) {
    // TODO: Implement this function
    const books = loadBooks();
    books.push(book);
    saveBooks(books);
    console.log(chalk.green(`Book "${book.title}" added!`));
}

function getUnreadBooks() {
    // TODO: Implement this function using filter()
    const books = loadBooks();
    return books.filter((book) => !book.read);
}

function getBooksByGenre(genre) {
    // TODO: Implement this function using filter()
    const books = loadBooks();
    return books.filter(
        (book) => book.genre.toLowerCase() === genre.toLowerCase()
    );
}

function markAsRead(id) {
    // TODO: Implement this function using map()
    const books = loadBooks();
    const updatedBooks = books.map((book) => {
        if (book.id === id) book.read = true;
        return book;
    });
    saveBooks(updatedBooks);
    console.log(chalk.green(`Book with ID ${id} marked as read.`));
}

function getTotalBooks() {
    // TODO: Implement this function using length
    return loadBooks().length;
}

function hasUnreadBooks() {
    // TODO: Implement this function using some()
    return loadBooks().some((book) => !book.read);
}

function printAllBooks() {
    // TODO: Implement this function
    // Loop through and display with chalk
    // Use green for read books, yellow for unread
    // Use cyan for titles
    const books = loadBooks();
    console.log(chalk.bold('\n📚 MY READING LIST 📚'));
    books.forEach((book) => {
        const status = book.read
            ? chalk.green('✓ Read')
            : chalk.yellow('⚠ Unread');
        console.log(
            `${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`
        );
    });
}

function printSummary() {
    // TODO: Implement this function
    // Show statistics with chalk
    // Display total books, read count, unread count
    // Use bold for stats
    const books = loadBooks();
    const total = books.length;
    const read = books.filter((b) => b.read).length;
    const unread = total - read;

    console.log(chalk.bold('\n📊 SUMMARY 📊'));
    console.log(`Total Books: ${total}`);
    console.log(`Read: ${read}`);
    console.log(`Unread: ${unread}`);
}

export {
    loadBooks,
    saveBooks,
    addBook,
    getUnreadBooks,
    getBooksByGenre,
    markAsRead,
    getTotalBooks,
    hasUnreadBooks,
    printAllBooks,
    printSummary,
};
