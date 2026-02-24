import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import api from "../store/axios"; // 1. Updated path to the store folder
import cartReducer from "../store/cartSlice";
import CartAndCheckout from "./CartAndCheckout";

// 2. Updated the mock to point to the store folder
vi.mock("../store/axios", () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

const renderWithRedux = (preloadedState: any) => {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState,
  });
  return render(
    <Provider store={store}>
      <CartAndCheckout />
    </Provider>,
  );
};

describe("CartAndCheckout Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows empty cart message when no items exist", () => {
    renderWithRedux({ cart: { items: [] } });
    expect(screen.getByText("No items in your cart yet.")).toBeInTheDocument();

    // Checkout button should be disabled
    const button = screen.getByRole("button", { name: /Place Order/i });
    expect(button).toBeDisabled();
  });

  it("renders cart items and calculates total correctly", () => {
    const stateWithItems = {
      cart: {
        items: [
          { id: "1", name: "Burger", price: 10, quantity: 2 },
          { id: "2", name: "Fries", price: 5, quantity: 1 },
        ],
      },
    };
    renderWithRedux(stateWithItems);

    expect(screen.getByText("Burger")).toBeInTheDocument();
    expect(screen.getByText("Fries")).toBeInTheDocument();

    // Total should be (10 * 2) + (5 * 1) = $25.00
    expect(screen.getByText("$25.00")).toBeInTheDocument();
  });

  it("submits the order successfully when form is filled", async () => {
    const stateWithItems = {
      cart: { items: [{ id: "1", name: "Burger", price: 10, quantity: 1 }] },
    };

    // Safely cast api.post as a Vitest Mock and provide the return value
    (api.post as Mock).mockResolvedValueOnce({ data: { id: "ORDER-123" } });

    renderWithRedux(stateWithItems);

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "John Doe" },
    });
    fireEvent.change(screen.getByLabelText(/Address/i), {
      target: { value: "123 Test St" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "555-1234" },
    });

    // Click submit
    const submitButton = screen.getByRole("button", { name: /Place Order/i });
    fireEvent.click(submitButton);

    // Assert the API was called with correct data
    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/orders", {
        customer: {
          name: "John Doe",
          address: "123 Test St",
          phone: "555-1234",
        },
        items: [{ id: "1", quantity: 1 }],
      });
    });

    // Assert the success message appears
    await waitFor(() => {
      expect(
        screen.getByText(/Order Placed Successfully!/i),
      ).toBeInTheDocument();
    });
  });
});
