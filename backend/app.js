const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const menuItems = [
  {
    id: "1",
    name: "Margherita Pizza",
    description: "Classic cheese and tomato with fresh basil",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
  },
  {
    id: "2",
    name: "Double Cheeseburger",
    description: "Beef patty with melted cheddar and secret sauce",
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
  },
  {
    id: "3",
    name: "Spicy Chicken Wings",
    description: "Crispy wings tossed in buffalo sauce (8 pcs)",
    price: 11.49,
    image:
      "https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=500&q=80",
  },
  {
    id: "4",
    name: "Caesar Salad",
    description: "Fresh romaine, parmesan, and garlic croutons",
    price: 8.99,
    image:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80",
  },
  {
    id: "5",
    name: "Sushi Platter",
    description: "Assorted fresh tuna and salmon rolls",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80",
  },
  {
    id: "6",
    name: "Chocolate Lava Cake",
    description: "Warm cake with a gooey chocolate center",
    price: 6.99,
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80",
  },
];
const orders = [];

app.get("/api/menu", (req, res) => res.json(menuItems));

app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body;

  if (!customer || !customer.name || !items || items.length === 0) {
    return res.status(400).json({ error: "Invalid order data" });
  }

  const newOrder = {
    id: Date.now().toString(),
    customer,
    items,
    status: "Order Received",
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });

  const created = Date.parse(order.createdAt);
  const elapsedSec = (Date.now() - created) / 1000;

  // Progression timings:
  // 0-10s: Order Received
  // 10-25s: Preparing
  // 25-45s: Out for Delivery
  // 45s+: Delivered
  let computedStatus = "Order Received";
  if (elapsedSec >= 45) computedStatus = "Delivered";
  else if (elapsedSec >= 25) computedStatus = "Out for Delivery";
  else if (elapsedSec >= 10) computedStatus = "Preparing";

  if (order.status !== computedStatus) {
    order.status = computedStatus;
  }

  res.json(order);
});

module.exports = app;
