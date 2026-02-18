// Place here the file operation functions for loading and saving books
import fs from 'node:fs'      
import path from 'node:path'  
import chalk from 'chalk'     

const dataDir = '.'   
const BOOKS = path.join(dataDir, 'books.json')




function loadBooks() {
  try {
    const data = fs.readFileSync(BOOKS, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log('books.json not found. Starting with empty list.')
      return []
    }
    if (error.name === "SyntaxError") {
      console.log('Invalid JSON in books.json. Starting with empty list.')
      return []
    }
    throw error
  }
}



function saveBooks(books) {
  try {
    fs.writeFileSync(BOOKS, JSON.stringify(books, null, 2))
  } catch (error) {
    console.log('Error saving books:', error.message)
  }
}


function addBook(book) {
  const books = loadBooks()
  books.push(book)
  saveBooks(books)
}



function getUnreadBooks() {
  const books = loadBooks()
  return books.filter(function(book) {
    return book.read === false
  })
}

function getBooksByGenre(genre) {
  const books = loadBooks()
  return books.filter(function(book) {
    return book.genre === genre
  })
}


function markAsRead(id) {
  const books = loadBooks()
  
  const updatedBooks = books.map(function(book) {
    if (book.id === id) {
      return { ...book, read: true }  
    }
    return book  
  })
  
  saveBooks(updatedBooks)
}



function getTotalBooks() {
  const books = loadBooks()
  return books.length
}

function hasUnreadBooks() {
  const books = loadBooks()
  return books.some(function(book) {
    return book.read === false
  })
}

function printAllBooks() {
  const books = loadBooks()

  console.log('\nAll Books:')

  books.forEach(function(book) {
    const title = chalk.cyan(book.title)
    const info = `${book.id}. ${title} by ${book.author} (${book.genre})`

    if (book.read === true) {
      console.log(chalk.green(info + ' ✓ Read'))
    } else {
      console.log(chalk.yellow(info + ' ⚠ Unread'))
    }
  })
}

function printSummary() {
  const total = getTotalBooks()
  const unread = getUnreadBooks().length
  const read = total - unread

  console.log(chalk.bold('\n📊 SUMMARY 📊'))
  console.log(chalk.bold('Total Books: ' + total))
  console.log(chalk.bold.green('Read: ' + read))
  console.log(chalk.bold.yellow('Unread: ' + unread))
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
  printSummary
}