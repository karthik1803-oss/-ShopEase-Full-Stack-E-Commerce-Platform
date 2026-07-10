import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="text-center py-10">Loading...</p>;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-10">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-lg w-full h-96 object-cover"
      />

      <div>
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-500 mb-3 hover:underline"
        >
          ← Back
        </button>
        <span className="text-xs text-gray-400 uppercase tracking-wide">
          {product.category}
        </span>
        <h1 className="text-2xl font-bold mt-1">{product.name}</h1>
        <p className="text-gray-600 mt-3">{product.description}</p>
        <p className="text-3xl font-bold text-brand mt-4">₹{product.price}</p>
        <p className="text-sm text-gray-500 mt-1">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        {product.stock > 0 && (
          <div className="flex items-center gap-3 mt-6">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border rounded-lg px-3 py-2"
            />
            <button
              onClick={handleAddToCart}
              className="bg-brand text-white px-6 py-2 rounded-lg hover:bg-brand-dark"
            >
              {added ? "Added!" : "Add to Cart"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
