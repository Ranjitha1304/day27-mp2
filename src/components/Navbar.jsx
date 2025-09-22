import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.length);
  const { toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">E-Shop</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/checkout">Checkout</Link>
        <button onClick={toggleTheme} className="theme-btn">🌓</button>
      </div>
    </nav>
  );
}

export default Navbar;
