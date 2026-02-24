import { useEffect, useState } from "react";
import api from "../store/axios";

interface OrderStatusProps {
  orderId: string;
}

export default function OrderStatus({ orderId }: OrderStatusProps) {
  const [status, setStatus] = useState<string>("Loading...");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await api.get(`/orders/${orderId}`);
        setStatus(response.data.status);
      } catch (err) {
        setError("Could not fetch order status.");
      }
    };

    fetchStatus();

    const intervalId = setInterval(() => {
      fetchStatus();
    }, 3000);

    if (status === "Out for Delivery") {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [orderId, status]);

  const getStepClass = (stepName: string) => {
    const statusOrder = ["Order Received", "Preparing", "Out for Delivery"];
    const currentIndex = statusOrder.indexOf(status);
    const stepIndex = statusOrder.indexOf(stepName);

    if (stepIndex < currentIndex) return "text-green-600 font-bold";
    if (stepIndex === currentIndex)
      return "text-blue-600 font-extrabold animate-pulse";
    return "text-gray-400";
  };

  if (error) return <div className="text-red-500 mt-4">{error}</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mt-8 max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-2">Track Your Order</h2>
      <p className="text-gray-500 mb-8">
        Order ID: <span className="font-mono">{orderId}</span>
      </p>

      <div className="flex justify-between items-center max-w-md mx-auto relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>

        <div className={`bg-white px-2 ${getStepClass("Order Received")}`}>
          <div className="w-8 h-8 mx-auto rounded-full bg-current mb-2 flex items-center justify-center text-white text-sm">
            1
          </div>
          <span>Received</span>
        </div>

        <div className={`bg-white px-2 ${getStepClass("Preparing")}`}>
          <div className="w-8 h-8 mx-auto rounded-full bg-current mb-2 flex items-center justify-center text-white text-sm">
            2
          </div>
          <span>Preparing</span>
        </div>

        <div className={`bg-white px-2 ${getStepClass("Out for Delivery")}`}>
          <div className="w-8 h-8 mx-auto rounded-full bg-current mb-2 flex items-center justify-center text-white text-sm">
            3
          </div>
          <span>Delivered</span>
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-md font-medium">
        Current Status: {status}
      </div>
    </div>
  );
}
