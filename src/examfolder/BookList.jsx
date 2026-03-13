import React, { useEffect, useState } from "react";
function BookList() {
  const [books,setBooks] = useState([]);
  useEffect(()=>{
    const data = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(data);
  },[]);
  return (
    <div>
      <h2>Book List</h2>
      <table border="1">
          <tr>
            <th>Book ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Price</th>
            <th>Publisher</th>
          </tr>
          {books.map((b,i)=>(
            <tr key={i}>
              <td>{b.bookId}</td>
              <td>{b.bookName}</td>
              <td>{b.author}</td>
              <td>{b.price}</td>
              <td>{b.publisher}</td>
            </tr>
          ))}
      </table>
    </div>
  );
}

export default BookList;