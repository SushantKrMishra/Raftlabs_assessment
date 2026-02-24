import { describe, expect, it } from "vitest";
import cartReducer, { addToCart, clearCart, removeFromCart } from "./cartSlice";

describe("Cart Slice Reducers", () => {
  const initialState = { items: [] };
  const mockItem = { id: "1", name: "Pizza", price: 10, quantity: 1 };

  it("should handle initial state", () => {
    expect(cartReducer(undefined, { type: "unknown" })).toEqual({ items: [] });
  });

  it("should handle adding a new item to the cart", () => {
    const actual = cartReducer(initialState, addToCart(mockItem));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0].id).toEqual("1");
  });

  it("should handle increasing quantity for an existing item", () => {
    const stateWithItem = { items: [mockItem] };
    // Add the same item again
    const actual = cartReducer(
      stateWithItem,
      addToCart({ ...mockItem, quantity: 2 }),
    );
    expect(actual.items[0].quantity).toEqual(3); // 1 + 2
  });

  it("should handle removing an item", () => {
    const stateWithItem = { items: [mockItem] };
    const actual = cartReducer(stateWithItem, removeFromCart("1"));
    expect(actual.items.length).toEqual(0);
  });

  it("should handle clearing the cart", () => {
    const stateWithItem = { items: [mockItem] };
    const actual = cartReducer(stateWithItem, clearCart());
    expect(actual.items.length).toEqual(0);
  });
});
