// script.jsx
import React from "react";
import { createRoot } from "react-dom/client";

// Define a simple function component
function Greeting({ name = "User" }) {
  return (
    <div className="card">
      <h1>Hello, {name}!</h1>
      <p>Welcome to JSX in React.</p>
      <p>2 + 2 = {2 + 2}</p>
    </div>
  );
}

// Render the component into the DOM
const root = createRoot(document.getElementById("root"));
root.render(<Greeting name="Alex" />);
