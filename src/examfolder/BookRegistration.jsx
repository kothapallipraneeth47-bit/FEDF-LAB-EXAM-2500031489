import React, { useState } from "react";

function BookRegistration() {

  const [book, setBook] = useState({
    bookId:"",
    bookName:"",
    author:"",
    price:"",
    publisher:""
  });

  const handleChange = (e) => {
    setBook({...book,[e.target.name]:e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let books = JSON.parse(localStorage.getItem("books")) || [];
    books.push(book);
    localStorage.setItem("books", JSON.stringify(books));
    alert("Book Added Successfully");
  };
  return (
    <div>
      <h2>Book Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="bookId" placeholder="Book ID" onChange={handleChange} /><br/><br/>
        <input name="bookName" placeholder="Book Name" onChange={handleChange} /><br/><br/>
        <input name="author" placeholder="Author" onChange={handleChange} /><br/><br/>
        <input name="price" placeholder="Price" onChange={handleChange} /><br/><br/>
        <input name="publisher" placeholder="Publisher" onChange={handleChange} /><br/><br/>
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}
export default BookRegistration;