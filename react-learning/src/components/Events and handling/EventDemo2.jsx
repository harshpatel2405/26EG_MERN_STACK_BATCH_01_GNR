
import React, { useState } from "react";

const EventDemo2 = () => {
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
    {
      id: "Or5",
      customer: "Karan",
      food: "French Fries",
      price: 90,
      quantity: 2,
      status: "Delivered",
    },
    {
      id: "Or6",
      customer: "Sneha",
      food: "Momos",
      price: 150,
      quantity: 3,
      status: "Preparing",
    },
    {
      id: "Or7",
      customer: "Arjun",
      food: "Cheese Pizza",
      price: 320,
      quantity: 1,
      status: "Pending",
    },
    {
      id: "Or8",
      customer: "Meera",
      food: "Cold Coffee",
      price: 110,
      quantity: 2,
      status: "Delivered",
    },
    {
      id: "Or9",
      customer: "Rohan",
      food: "Veg Sandwich",
      price: 130,
      quantity: 2,
      status: "Preparing",
    },
    {
      id: "Or10",
      customer: "Anjali",
      food: "Paneer Pizza",
      price: 280,
      quantity: 1,
      status: "Pending",
    },
    {
      id: "Or11",
      customer: "Vikram",
      food: "Pav Bhaji",
      price: 140,
      quantity: 3,
      status: "Delivered",
    },
    {
      id: "Or12",
      customer: "Pooja",
      food: "Masala Dosa",
      price: 120,
      quantity: 2,
      status: "Preparing",
    },
    {
      id: "Or13",
      customer: "Yash",
      food: "Cheese Burger",
      price: 160,
      quantity: 2,
      status: "Pending",
    },
    {
      id: "Or14",
      customer: "Diya",
      food: "Chocolate Shake",
      price: 180,
      quantity: 1,
      status: "Delivered",
    },
    {
      id: "Or15",
      customer: "Krish",
      food: "White Sauce Pasta",
      price: 220,
      quantity: 2,
      status: "Preparing",
    },
  ]);

  const [search, setSearch] = useState("");

  // SEARCH ORDERS
  const filteredOrders = orders.filter((order) => {
    return (
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.food.toLowerCase().includes(search.toLowerCase()) ||
      order.price.toString().includes(search) ||
      order.id.toLowerCase().includes(search.toLowerCase())
    );
  });

  // CALCULATE TOTAL REVENUE
  const totalOrderValue = filteredOrders.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  );

  // ADD NEW ORDER
  function addNewOrder() {
    let name = prompt("Enter your name");
    if (!name) return;

    let food = prompt("Enter your Food");
    if (!food) return;

    let price = parseInt(prompt("Enter Price"));
    if (isNaN(price) || price <= 0) return;

    let quantity = parseInt(prompt("Enter Quantity"));
    if (isNaN(quantity) || quantity <= 0) return;

    const newData = {
      id: "Or" + (orders.length + 1),
      customer: name,
      food: food,
      price: price,
      quantity: quantity,
      status: "Pending",
    };

    setOrders([...orders, newData]);
  }

  // DELETE ORDER
  function deleteOrder(id) {
    let UpdatedOrder = orders.filter(
      (order) => order.id !== id
    );

    setOrders(UpdatedOrder);
  }

  // UPDATE QUANTITY
  function updateQuantity(type, id) {
    let newOrder = orders.map((order) => {
      if (order.id === id) {
        if (type === "add") {
          return {
            ...order,
            quantity: order.quantity + 1,
          };
        } else if (order.quantity > 1) {
          return {
            ...order,
            quantity: order.quantity - 1,
          };
        }
      }

      return order;
    });

    setOrders(newOrder);
  }

  return (
    <div>

      {/* TOP SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >

        <button
          className="btn btn-info"
          style={{ margin: "10px" }}
          onClick={addNewOrder}
        >
          Add New Order
        </button>
{filteredOrders.length > 1 &&
        <button
          className="btn btn-success"
          style={{ margin: "10px" }}
        >
          Revenue : ₹{totalOrderValue}
        </button>}

        <div>
          <label>Search : </label>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              margin: "10px",
              padding: "3px",
              borderRadius: "4px",
            }}
            placeholder="Enter name, food, ID or price"
          />

          <button
            className="btn btn-secondary"
            onClick={() => setSearch("")}
          >
            Clear
          </button>
        </div>

      </div>

      {/* ORDER TABLE */}
      <table className="table table-striped table-dark">

        <thead>
          <tr>
            <th>Sr.No.</th>
            <th>ID</th>
            <th>Customer</th>
            <th>Food</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Bill Amount</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {filteredOrders.length > 0 ? (

            filteredOrders.map((order, index) => {

              return (
                <tr key={order.id}>

                  <td>{index + 1}</td>

                  <td>{order.id}</td>

                  <td>{order.customer}</td>

                  <td>{order.food}</td>

                  <td>₹{order.price}</td>

                  <td>
                    {order.quantity}

                    <button
                      onClick={() =>
                        updateQuantity("remove", order.id)
                      }
                      className="btn btn-info"
                      style={{ margin: "2px" }}
                    >
                      -
                    </button>

                    <button
                      onClick={() =>
                        updateQuantity("add", order.id)
                      }
                      className="btn btn-info"
                      style={{ margin: "2px" }}
                    >
                      +
                    </button>
                  </td>

                  <td>
                    ₹{order.price * order.quantity}
                  </td>

                  <td>{order.status}</td>

                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteOrder(order.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              );

            })

          ) : (

            <tr>
              <td colSpan="9" className="text-center">
                No Orders Found!
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
};

export default EventDemo2;
