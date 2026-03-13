import React from "react";
import download from "./download.jpg"
function Home() {
  return (
    <div>

      <h2>Welcome to React Lab Exam App</h2>

      <img
        src={download}
        alt="Library"
        width="400"
      />

    </div>
  );
}

export default Home;