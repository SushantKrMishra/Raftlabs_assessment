const request = require("supertest");
const app = require("../app");

describe("Food Delivery API Tests", () => {
  let createdOrderId;

  it("GET /api/menu - should return a list of menu items", async () => {
    const res = await request(app).get("/api/menu");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("name");
    expect(res.body[0]).toHaveProperty("price");
  });

  it("POST /api/orders - should fail if input is invalid", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send({ customer: { name: "John" } });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error", "Invalid order data");
  });

  it("POST /api/orders - should place a new order successfully", async () => {
    const newOrder = {
      customer: { name: "Alice", address: "123 Main St", phone: "555-1234" },
      items: [{ id: "1", quantity: 2 }],
    };

    const res = await request(app).post("/api/orders").send(newOrder);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("status", "Order Received");

    createdOrderId = res.body.id;
  });

  it("GET /api/orders/:id - should fetch the order status", async () => {
    const res = await request(app).get(`/api/orders/${createdOrderId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(createdOrderId);
    expect(res.body).toHaveProperty("status");
  });
});
