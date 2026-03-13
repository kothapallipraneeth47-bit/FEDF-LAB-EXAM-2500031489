import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactNavbar from "./examfolder/ReactNavBar";
import Home from "./examfolder/Home";
import BookRegistration from "./examfolder/BookRegistration";
import BookList from "./examfolder/BookList";
import ApiDemo from "./examfolder/APIdemo";
import PageNotFound from "./examfolder/PageNotFound";
function App() {
  return (
    <BrowserRouter>
      <ReactNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<BookRegistration />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/api" element={<ApiDemo />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;