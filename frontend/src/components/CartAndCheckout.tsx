import { useState } from "react";
import api from "../store/axios";
import { clearCart, removeFromCart } from "../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import OrderStatus from "./OrderStatus";

export default function CartAndCheckout() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    address: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccessId, setOrderSuccessId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await api.post("/orders", {
        customer: customerInfo,
        items: cartItems.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      });

      dispatch(clearCart());
      setOrderSuccessId(response.data.id);
    } catch {
      setError("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccessId) {
    return (
      <div className="max-w-4xl mx-auto p-6 mt-8">
        <div className="text-center bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <h2 className="text-3xl font-bold text-green-700 mb-2">
            Order Placed Successfully!
          </h2>
          <p className="text-gray-700">
            Your kitchen is receiving the details now.
          </p>
        </div>

        <OrderStatus orderId={orderSuccessId} />

        <div className="text-center mt-8">
          <button
            onClick={() => setOrderSuccessId(null)}
            className="text-blue-600 hover:underline"
          >
            Place another order
          </button>
        </div>
      </div>
    );
  }

  if (orderSuccessId) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center bg-green-50 border border-green-200 rounded-lg mt-8">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          Order Placed Successfully!
        </h2>
        <p className="text-lg mb-4">
          Your order ID is:{" "}
          <span className="font-mono font-bold">{orderSuccessId}</span>
        </p>
        <p className="text-gray-600">
          Save this ID to track your order status.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">No items in your cart yet.</p>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity} x ${item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center pt-4 text-xl font-bold">
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">Delivery Details</h2>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleCheckout} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              id="name"
              required
              type="text"
              name="name"
              value={customerInfo.name}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Address
            </label>
            <input
              id="address"
              required
              type="text"
              name="address"
              value={customerInfo.address}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="123 Main St, Apt 4B"
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone Number
            </label>
            <input
              id="phone"
              required
              type="tel"
              name="phone"
              value={customerInfo.phone}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="(555) 123-4567"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting || cartItems.length === 0}
            className="w-full bg-green-600 text-white font-bold py-3 rounded hover:bg-green-700 transition disabled:bg-gray-400 mt-4"
          >
            {isSubmitting
              ? "Processing..."
              : `Place Order ($${cartTotal.toFixed(2)})`}
          </button>
        </form>
      </div>
    </div>
  );
}
