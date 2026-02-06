// This component will be responsible for rendering the order details, including the pizza and any additional items or options selected by the user.
// It will also handle the submission of the order to the backend server.
/* 
!difrent ways to export and import components in React:
?1. Default Export and Import:
   - Export: export default ComponentName;
    - Import: import ComponentName from './ComponentName.jsx';
?2. Named Export and Import:
   - Export: export const ComponentName = () => { ... };
    - Import: import { ComponentName } from './ComponentName.jsx';
?3. Multiple Named Exports and Imports:
   - Export: export const ComponentOne = () => { ... };
              export const ComponentTwo = () => { ... };
    - Import: import { ComponentOne, ComponentTwo } from './Components.jsx';
?4. Aliased Import:
   - Export: export const ComponentName = () => { ... };
    - Import: import { ComponentName as AliasName } from './ComponentName.jsx';
?5. Default Export with Named Exports:
    - Export: export default ComponentName;
              export const AnotherComponent = () => { ... };
    - Import: import ComponentName, { AnotherComponent } from './Components.jsx'; 
?6. Re-exporting from another module:
   - Export: export { ComponentName } from './ComponentName.jsx';
    - Import: import { ComponentName } from './ComponentName.jsx';  
  !who is the best? 
  It depends on the use case. Default exports are often used when a module only exports one main component, while named exports are useful when a module exports multiple components.
   It's important to choose the export and import style that best fits the structure of your code and makes it easier to understand and maintain.
*/

import Pizza from "./Pizza.jsx";
import { useState } from "react";

export default function Order() {
  // const pizzaType = "pepperoni";
  // const pizzaSize = "M";
  const [pizzaType, setPizzaType] = useState("pepperoni");
  const [pizzaSize, setPizzaSize] = useState("M");

  return (
    <div className="order">
      <h2>Create Order</h2>
      <form>
        <div>
          <div>
            <label htmlFor="pizza-type">Pizza Type</label>
            <select
              onChange={(e) => setPizzaType(e.target.value)}
              name="pizza-type"
              value={pizzaType}
            >
              <option value="pepperoni">The Pepperoni Pizza</option>
              <option value="hawaiian">The Hawaiian Pizza</option>
              <option value="big_meat">The Big Meat Pizza</option>
            </select>
          </div>
          <div
          // first way to handle the change of the pizza size
           onChange={(e) => setPizzaSize(e.target.value)}>
            <label htmlFor="pizza-size">Pizza Size</label>
            <div>
              <span>
                <input
                  checked={pizzaSize === "S"}
                  type="radio"
                  name="pizza-size"
                  value="S"
                  id="pizza-s"
                  // second way to handle the change of the pizza size
                  // onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-s">Small</label>
              </span>
              <span>
                <input
                  checked={pizzaSize === "M"}
                  type="radio"
                  name="pizza-size"
                  value="M"
                  id="pizza-m"
                  // second way to handle the change of the pizza size
                  // onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-m">Medium</label>
              </span>
              <span>
                <input
                  checked={pizzaSize === "L"}
                  type="radio"
                  name="pizza-size"
                  value="L"
                  id="pizza-l"
                  // second way to handle the change of the pizza size
                  // onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-l">Large</label>
              </span>
            </div>
          </div>
          <button type="submit">Add to Cart</button>
        </div>
        <div className="order-pizza">
          <Pizza
            name="Pepperoni"
            description="Mozzarella Cheese, Pepperoni"
            image="/public/pizzas/pepperoni.webp"
          />
          <p>$13.37</p>
        </div>
      </form>
    </div>
  );
}
