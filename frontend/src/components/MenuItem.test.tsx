import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { describe, expect, it } from "vitest";
import cartReducer from "../store/cartSlice";
import MenuItem from "./MenuItem";

// Helper function to render components with a Redux store
const renderWithRedux = (component: React.ReactElement) => {
  const store = configureStore({
    reducer: { cart: cartReducer },
  });
  return render(<Provider store={store}>{component}</Provider>);
};

describe("MenuItem Component", () => {
  const mockProps = {
    id: "1",
    name: "Spicy Burger",
    description: "A very spicy burger",
    price: 15.99,
    image: "https://via.placeholder.com/150",
  };

  it("renders the food item details correctly", () => {
    renderWithRedux(<MenuItem {...mockProps} />);

    // Check if name and description are rendered
    expect(screen.getByText("Spicy Burger")).toBeInTheDocument();
    expect(screen.getByText("A very spicy burger")).toBeInTheDocument();

    // Check if price is formatted correctly
    expect(screen.getByText("$15.99")).toBeInTheDocument();
  });

  it("increases the quantity when the + button is clicked", () => {
    renderWithRedux(<MenuItem {...mockProps} />);

    const quantityDisplay = screen.getByText("1");
    const plusButton = screen.getByText("+");

    // Initial state
    expect(quantityDisplay).toBeInTheDocument();

    // Click '+'
    fireEvent.click(plusButton);

    // Check if it updated to 2
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("does not decrease quantity below 1", () => {
    renderWithRedux(<MenuItem {...mockProps} />);

    const minusButton = screen.getByText("-");

    // Click '-' while at 1
    fireEvent.click(minusButton);

    // Should still be 1
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
