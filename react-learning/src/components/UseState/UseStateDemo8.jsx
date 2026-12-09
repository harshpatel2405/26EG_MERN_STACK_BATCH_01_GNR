/*
* Create a React application to manage customer food orders using `useState` and an Array of Objects.
* 
* ### Initial Data
* 
* ```jsx
* const [orders, setOrders] = useState([
*     { id: 1, customer: "Rahul", food: "Pizza", price: 250, quantity: 2, status: "Pending" },
*     { id: 2, customer: "Priya", food: "Burger", price: 120, quantity: 3, status: "Delivered" },
*     { id: 3, customer: "Amit", food: "Pasta", price: 180, quantity: 2, status: "Preparing" },
*     { id: 4, customer: "Neha", food: "Sandwich", price: 100, quantity: 4, status: "Pending" }
* ]);
* ```
* 
* ## Requirements
* 
* 1. **Display All Orders:** Display all customer orders in a table using `map()`.
* 
* 2. **Add New Order:** Add a new customer order using input fields. Accept customer name, food name, price, and quantity. Generate a unique ID and set the default status to "Pending".
* 
* 3. **Delete Order:** Delete a particular order using its ID.
* 
* 4. **Update Order Status:** Provide an option to update the order status. Available statuses:
*    - Pending
*    - Preparing
*    - Delivered
* 
* 5. **Update Quantity:** Provide buttons to increase or decrease the quantity of a particular food order. Quantity must not become less than 1.
* 
* 6. **Display Pending Orders:** Display only those orders whose status is "Pending" using `filter()`.
* 
* 7. **Display Delivered Orders:** Display only those orders whose status is "Delivered" using `filter()`.
* 
* 8. **Calculate Individual Bill:** Calculate and display the total bill for each order using:
* 
*    `Total Bill = Price × Quantity`
* 
* 9. **Calculate Restaurant Revenue:** Use `reduce()` to calculate the total restaurant revenue. Only include orders whose status is "Delivered".
* 
* 10. **Display Total Orders:** Display the total number of orders currently available in the application.
* 
* ## Additional Conditions
* 
* 1. Use only React `useState` for state management.
* 2. Use an array of objects to store all orders.
* 3. Use `map()` to display orders.
* 4. Use `filter()` to delete orders and display orders based on status.
* 5. Use the spread operator (`...`) to add and update objects.
* 6. Use `reduce()` to calculate total revenue.
* 7. Do not directly modify the original state array or its objects.
* 8. Perform all operations using separate functions.
* 9. Display updated information immediately after every operation.
* 10. Do not use `useEffect`, `localStorage`, Redux, or any external libraries.

* **Concepts Covered:** React Components, useState, Array of Objects, map(), filter(), reduce(), Spread Operator, Object Updating, Conditional Rendering, and CRUD Operations.
*/

import React, { useState } from "react";

const UseStateDemo8 = () => {
  const [orders, setOrders] = useState([
    {
      id: "Or1",
      customer: "Rahul",
      food: "Pizza",
      price: 250,
      quantity: 2,
      status: "Pending",
    },
    {
      id: "Or2",
      customer: "Priya",
      food: "Burger",
      price: 120,
      quantity: 3,
      status: "Delivered",
    },
    {
      id: "Or3",
      customer: "Amit",
      food: "Pasta",
      price: 180,
      quantity: 2,
      status: "Preparing",
    },
    {
      id: "Or4",
      customer: "Neha",
      food: "Sandwich",
      price: 100,
      quantity: 4,
      status: "Pending",
    },
  ]);
  let count = 1;

  function addNewOrder() {
    let id = orders.length + 1;
    let name = prompt("Enter your name");
    let food = prompt("Enter your Food");
    let price = prompt("Enter Price");
    let quantity = prompt("Enter Quantity");
    let status = "Pending";

    const newData = {
      id: "Or" + id,
      customer: name,
      food: food,
      price: price,
      quantity: quantity,
      status: status,
    };

    setOrders([...orders, newData]);
  }

  function deleteOrder(id) {
    let AllOrders = [...orders];
    let UpdatedOrder = AllOrders.filter((order) => order.id != id);
    setOrders(UpdatedOrder);
  }

  function updateQuantity(type, id) {
    let newOrder = orders.map((order) => {
      if (order.id == id) {
        let newObject;
        if (type == "add")
          newObject = { ...order, quantity: order.quantity + 1 };
        else {
          if (order.quantity == 1) return order
           else newObject = { ...order, quantity: order.quantity - 1 };
        }
        return newObject;
      } else {
        return order;
      }
    });
    setOrders(newOrder);
  }

  return (
    <div>
      <button
        class="btn btn-info"
        style={{ margin: "10px" }}
        onClick={addNewOrder}
      >
        Add New Order
      </button>
      <table class="table table-striped table-dark">
        <thead>
          <tr>
            <th>Sr.No.</th>
            <th>ID</th>
            <th>Customer</th>
            <th>Food</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Bill Amount </th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            return (
              <tr key={order.id}>
                <td>{count++}</td>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.food}</td>
                <td>{order.price}</td>
                <td>
                  {order.quantity} {" "}
                  <button onClick={() => updateQuantity("remove", order.id)} class="btn btn-info" style={{"margin":"2px"}}>
                    {" "}
                    -
                  </button>
                  <button onClick={() => updateQuantity("add", order.id)} class="btn btn-info" style={{"margin":"2px"}}>
                    +
                  </button>
                </td>
                <td>{order.price * order.quantity}</td>
                <td>{order.status}</td>
                <td>
                  <button
                    class="btn btn-danger"
                    onClick={() => deleteOrder(order.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default UseStateDemo8;
