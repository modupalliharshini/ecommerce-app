import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Navbar() {
  const { cart } = useContext(StoreContext);

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">ShopEasy</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        className="search"
      />

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          Cart 🛒
          <span className="cart-count">{cart.length}</span>
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;