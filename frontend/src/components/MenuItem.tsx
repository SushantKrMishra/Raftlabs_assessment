import { useState } from "react";
import { addToCart } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";

interface MenuItemProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export default function MenuItem({
  id,
  name,
  description,
  price,
  image,
}: MenuItemProps) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    dispatch(addToCart({ id, name, price, quantity }));
    setQuantity(1);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col h-full">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-lg mb-4 bg-gray-100"
        onError={(e) => {
          e.currentTarget.src = "https://via.placeholder.com/500?text=No+Image";
        }}
      />

      <h3 className="text-xl font-bold mb-1 text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500 mb-4 flex-grow">{description}</p>
      <p className="text-lg font-extrabold mb-4 text-gray-900">
        ${price.toFixed(2)}
      </p>

      <div className="flex items-center gap-3 w-full justify-between mt-auto">
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-200 text-gray-700 font-bold transition"
          >
            -
          </button>
          <span className="px-3 py-1.5 text-gray-900 font-medium min-w-[2.5rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-200 text-gray-700 font-bold transition"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
