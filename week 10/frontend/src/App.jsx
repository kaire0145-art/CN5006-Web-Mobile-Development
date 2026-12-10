import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import Book_Form from './components/AddBook';
import Book_UpDateForm from './components/BookUpdate';
import DeleteBook from './components/Delete_Book';
import FncDisplayBooks from './components/DsplyBk_fnCompt';

function App() {
  return (
    <div className="container">

      <h1>Online Library Management System</h1>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/add"> Add Book</Link> |
        <Link to="/books"> View Books</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FncDisplayBooks />} />
        <Route path="/add" element={<Book_Form />} />
        <Route path="/books" element={<FncDisplayBooks />} />
        <Route path="/edit/:id" element={<Book_UpDateForm />} />
        <Route path="/Delete/:id" element={<DeleteBook />} />
      </Routes>

    </div>
  );
}

export default App;