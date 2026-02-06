import { createRoot } from "react-dom/client";
// import Pizza from "./Pizza.jsx";
import Order from "./order.jsx";
//! this code is was app.js 
/*
import React from "react";
const App = () => {
  React.createElement("div", {}, [
    React.createElement("h1", {}, "Padre Gino's"),
    React.createElement(Pizza, {
      name: "The Pepperoni Pizza",
      description: "Mozzarella Cheese, Pepperoni",
    }),
    React.createElement(Pizza, {
      name: "The Hawaiian Pizza",
      description: "Sliced Ham, Pineapple, Mozzarella Cheese",
    }),
    React.createElement(Pizza, {
      name: "The Big Meat Pizza",
      description: "Bacon, Pepperoni, Italian Sausage, Chorizo Sausage",
    }),
  ]);
};
*/
const App = () => {
  return (
    <div>
      <h1 className="logo">Padre Gino's</h1>
      <Order />
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />); //! here also i can use React.createElement(App) instead of <App />
