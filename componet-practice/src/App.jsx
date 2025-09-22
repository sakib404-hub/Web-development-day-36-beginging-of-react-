import './App.css'
import Student from './Student'
import Book from './Book'

function App() {

  const books = [
    { id: 1, name: 'The Godfather', author: 'Mario Puzo', type: 'Crime Thriller' },
    { id: 2, name: 'To Kill a Mockingbird', author: 'Harper Lee', type: 'Classic Fiction' },
    { id: 3, name: '1984', author: 'George Orwell', type: 'Dystopian' },
    { id: 4, name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', type: 'Classic Fiction' },
    { id: 5, name: 'Moby Dick', author: 'Herman Melville', type: 'Adventure' },
    { id: 6, name: 'Pride and Prejudice', author: 'Jane Austen', type: 'Romance' },
    { id: 7, name: 'The Hobbit', author: 'J.R.R. Tolkien', type: 'Fantasy' },
    { id: 8, name: 'The Da Vinci Code', author: 'Dan Brown', type: 'Mystery Thriller' },
    { id: 9, name: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', type: 'Fantasy' },
    { id: 10, name: 'The Alchemist', author: 'Paulo Coelho', type: 'Philosophical Fiction' }
  ];

  return (
    <div>
      <h1>Books</h1>
      {
        books
          .map((book) =>
            <Book
              key={book.id}
              name={book.name}
              author={book.author}
              type={book.type}>
            </Book>)
      }
      <Student name='Shakib' age={22} dept='CSE'></Student>
      <Student name='Munia Akther' age={19} dept='CSE'></Student>
      <Student name='Ruhul Amin Badsha' age={24} dept='CSE'></Student>
      <Student name='Sajidur Rahman' age={22} dept='SWE'></Student>
    </div>
  )
}

export default App
