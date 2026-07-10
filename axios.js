import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col"
    >
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-gray-400 uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-semibold text-gray-800 mt-1">{product.name}</h3>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand">
            ₹{product.price}
          </span>
          {product.stock === 0 ? (
            <span className="text-xs text-red-500">Out of stock</span>
          ) : (
            <span className="text-xs text-green-600">In stock</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
