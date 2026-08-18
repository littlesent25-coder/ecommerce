import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styling/nav-bar.css";
import { Menu, X, ShoppingCart, Search, User, LayoutDashboard } from "lucide-react";
import { isAdmin } from "../services/api";

interface NavBarProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  cartCount?: number;
  onSignInClick?: () => void;
  onSignUpClick?: () => void;
  onHomeClick?: () => void;
  onShopClick?: () => void;
  onFeaturedClick?: () => void;
  onRecommendedClick?: () => void;
  onCartClick?: () => void;
}

const NavBar: React.FC<NavBarProps> = ({
  searchQuery = "",
  onSearchChange,
  cartCount = 0,
  onSignInClick,
  onSignUpClick,
  onHomeClick,
  onShopClick,
  onFeaturedClick,
  onRecommendedClick,
  onCartClick,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userIsAdmin = isAdmin();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">Ecommerce</div>

        {/* Desktop Links */}
        <div className="navbar-links">
          <a href="#" className="links" onClick={(event) => { event.preventDefault(); onHomeClick?.(); }}>Home</a>
          <a href="#" className="links" onClick={(event) => { event.preventDefault(); onShopClick?.(); }}>Shop</a>
          <a href="#" className="links" onClick={(event) => { event.preventDefault(); onFeaturedClick?.(); }}>Featured</a>
          <a href="#" className="links" onClick={(event) => { event.preventDefault(); onRecommendedClick?.(); }}>Recommended</a>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search products..."
          />
        </div>

        {/* Right Section */}
        <div className="navbar-actions">
          {/* Cart */}
          <button className="cart-icon" onClick={onCartClick} type="button" aria-label="View cart">
            <ShoppingCart />
            <span className="cart-count">{cartCount}</span>
          </button>

          {/* User */}
          <div className="user-icon"><User /></div>

          {/* Admin Link - ONLY for admins */}
          {token && userIsAdmin && (
            <button
              className="admin-link-btn"
              onClick={() => navigate("/admin")}
              type="button"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#4b5563", padding: "8px" }}
              title="Admin Panel"
            >
              <LayoutDashboard size={20} />
            </button>
          )}

          {/* Auth Buttons */}
          {!token ? (
            <div className="sign-buttons">
              <button className="sign-in" onClick={onSignInClick}>Sign In</button>
              <button className="sign-up" onClick={onSignUpClick}>Sign Up</button>
            </div>
          ) : (
            <button
              className="sign-in"
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/sign-in";
              }}
              style={{ background: "#ef4444", color: "white" }}
            >
              Logout
            </button>
          )}

          {/* Mobile Menu Button */}
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <a href="#" onClick={(event) => { event.preventDefault(); onHomeClick?.(); }}>Home</a>
          <a href="#" onClick={(event) => { event.preventDefault(); onShopClick?.(); }}>Shop</a>
          <a href="#" onClick={(event) => { event.preventDefault(); onFeaturedClick?.(); }}>Featured</a>
          <a href="#" onClick={(event) => { event.preventDefault(); onRecommendedClick?.(); }}>Recommended</a>

          {token && userIsAdmin && (
            <a href="#" onClick={(event) => { event.preventDefault(); navigate("/admin"); }}>Admin Panel</a>
          )}

          <div className="mobile-search">
            <Search size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder="Search products..."
            />
          </div>

          {!token ? (
            <>
              <button className="mobile-sign-in" onClick={onSignInClick}>Sign In</button>
              <button className="mobile-sign-up" onClick={onSignUpClick}>Sign Up</button>
            </>
          ) : (
            <button
              className="mobile-sign-in"
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/sign-in";
              }}
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default NavBar;