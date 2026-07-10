import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-brand text-white shadow-md sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          ShopEase
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="hover:text-blue-100">
            Home
          </Link>
          <Link to="/cart" className="hover:text-blue-100 relative">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {userInfo ? (
            <>
              <Link to="/orders" className="hover:text-blue-100">
                My Orders
              </Link>
              {userInfo.role === "admin" && (
                <Link to="/admin" className="hover:text-blue-100">
                  Admin
                </Link>
              )}
              <span className="text-blue-100">Hi, {userInfo.name}</span>
              <button
                onClick={handleLogout}
                className="bg-white text-brand px-3 py-1.5 rounded hover:bg-blue-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-100">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-brand px-3 py-1.5 rounded hover:bg-blue-50"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
