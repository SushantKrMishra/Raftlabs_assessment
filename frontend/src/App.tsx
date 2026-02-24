import CartAndCheckout from "./components/CartAndCheckout";
import MenuList from "./components/MenuList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-12">
      <header className="bg-white shadow-sm py-4 mb-8">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-2xl font-extrabold text-blue-600">
            QuickBite Delivery
          </h1>
        </div>
      </header>

      <main>
        <MenuList />
        <hr className="my-12 border-gray-300 max-w-6xl mx-auto" />
        <CartAndCheckout />
      </main>
    </div>
  );
}

export default App;
