import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-brand font-medium hover:underline">
          Continue shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-brand font-bold">₹{item.price}</p>
            </div>
            <input
              type="number"
              min="1"
              max={item.stock}
              value={item.quantity}
              onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
              className="w-16 border rounded px-2 py-1"
            />
            <button
              onClick={() => removeFromCart(item._id)}
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <span className="text-lg font-semibold">Total: ₹{cartTotal}</span>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-brand text-white px-6 py-2 rounded-lg hover:bg-brand-dark"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
