import { useEffect, useState } from "react";
import api from "../store/axios";
import MenuItem from "./MenuItem";

interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export default function MenuList() {
  const [menuItems, setMenuItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await api.get("/menu");
        setMenuItems(response.data);
        setLoading(false);
      } catch {
        setError("Failed to load menu items.");
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) return <div className="text-center p-8">Loading menu...</div>;
  if (error) return <div className="text-center text-red-500 p-8">{error}</div>;

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-900">
        Our Menu
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <MenuItem
            key={item.id}
            id={item.id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}
