import React from "react";
import { Link } from "react-router-dom";
function ReactNavbar() {
  return (
    <div>
      <h2>ReactLabExamApp</h2>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/register">Book Registration</Link> |
        <Link to="/books">Book List</Link> |
        <Link to="/api">API Demo</Link>
      </nav>
    </div>
  );
}
export default ReactNavbar;