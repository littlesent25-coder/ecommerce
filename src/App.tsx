import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from "react-router-dom";
import { useEffect, useState, useMemo, useCallback } from "react";
import NavBar from "./components/nav-bar";
import Hero from "./components/hero";
import RecommendedProducts from "./components/recommended-products";
import ProductCards from "./components/product-cards";
import Shop from "./components/shop";
import Footer from "./components/footer";
import Card from "./components/card";
import SignIn from "./components/sign-in";
import SignUp from "./components/sign-up";
import Cart from "./components/cart";
import ProductDetailsPage from "./components/Product-details-page";
import ProductModal from "./components/Product-modal";
import AdminPanel from "./components/AdminPanel";
import { api, isAdmin } from "./services/api";

export interface Product {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  colors?: string[];
  colorImages?: Record<string, string>;
  sizes?: string[];
  reviews?: Review[];
  videoUrl?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: string;
  image: string;
  quantity: number;
}

// ========== AUTH GUARD COMPONENTS ==========
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/sign-in" replace />;
  }
  return <>{children}</>;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/sign-in" replace />;
  }
  if (!isAdmin()) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Hide footer on auth pages
  const isAuthPage = location.pathname === "/sign-in" || location.pathname === "/sign-up";
  const isAdminPage = location.pathname.startsWith("/admin");

  // Fetch user on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.me().then((data) => {
        if (!data.error) {
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      });
    }
  }, []);

  useEffect(() => {
    api.getProducts("?limit=100")
      .then((data) => {
        if (data.products) {
          setProducts(data.products);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.getCart().then((data) => {
        if (!data.error && data.items) {
          setCartItems(data.items);
        }
      });
    }
  }, []);

  const refreshCart = useCallback(() => {
    api.getCart().then((data) => {
      if (!data.error && data.items) {
        setCartItems(data.items);
      }
    });
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/sign-in");
      return;
    }
    const baseProductId = product.id.split("-")[0];
    api.addToCart({
      product_id: baseProductId,
      quantity: 1,
      variant_color: (product as any).selectedColor || null,
      variant_size: (product as any).selectedSize || null,
    }).then(() => {
      refreshCart();
    });
  }, [navigate, refreshCart]);

  const handleRemoveFromCart = (cartId: string) => {
    api.removeCartItem(parseInt(cartId)).then(() => {
      refreshCart();
    });
  };

  const handleUpdateQuantity = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(cartId);
    } else {
      api.updateCartItem(parseInt(cartId), quantity).then(() => {
        refreshCart();
      });
    }
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) =>
      [product.title, product.description, product.category]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [searchQuery, products]);

  const isSearching = searchQuery.trim().length > 0;

  useEffect(() => {
    if (location.pathname !== "/") return;
    const hash = location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [location]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) return <div style={{ textAlign: "center", padding: "40px" }}>Loading...</div>;

  return (
    <>
      {!isAdminPage && (
        <NavBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          cartCount={cartCount}
          onSignInClick={() => navigate("/sign-in")}
          onSignUpClick={() => navigate("/sign-up")}
          onShopClick={() => {
            setSearchQuery("");
            navigate("/shop");
          }}
          onHomeClick={() => {
            setSearchQuery("");
            navigate("/");
          }}
          onFeaturedClick={() => {
            setSearchQuery("");
            navigate("/#featured");
          }}
          onRecommendedClick={() => {
            setSearchQuery("");
            navigate("/#recommended");
          }}
          onCartClick={() => {
            setSearchQuery("");
            navigate("/cart");
          }}
        />
      )}

      <Routes>
        {/* Public routes - redirect to home if logged in */}
        <Route
          path="/sign-in"
          element={
            <PublicRoute>
              <SignIn
                onSignUpClick={() => navigate("/sign-up")}
                onHomeClick={() => navigate("/")}
              />
            </PublicRoute>
          }
        />
        <Route
          path="/sign-up"
          element={
            <PublicRoute>
              <SignUp
                onSignInClick={() => navigate("/sign-in")}
                onHomeClick={() => navigate("/")}
              />
            </PublicRoute>
          }
        />

        {/* Protected store routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              {isSearching ? (
                <SearchResults
                  query={searchQuery}
                  results={searchResults}
                  onOpenModal={setModalProduct}
                  onSelectProduct={(product) => navigate(`/product/${product.id}`)}
                />
              ) : (
                <>
                  <Hero onShopClick={() => navigate("/shop")} />
                  <ProductCards
                    products={products.slice(0, 5)}
                    onOpenModal={setModalProduct}
                  />
                  <RecommendedProducts
                    products={products.slice(2, 7)}
                    onOpenModal={setModalProduct}
                  />
                </>
              )}
            </ProtectedRoute>
          }
        />
        <Route
          path="/shop"
          element={
            <ProtectedRoute>
              <Shop
                products={products}
                searchQuery={searchQuery}
                onOpenModal={setModalProduct}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/product/:productId"
          element={
            <ProtectedRoute>
              <ProductDetailsRoute
                products={products}
                onBack={() => navigate(-1)}
                onAddToCart={handleAddToCart}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart
                items={cartItems}
                onRemove={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
                onBackShop={() => navigate("/shop")}
              />
            </ProtectedRoute>
          }
        />

        {/* Admin route - protected */}
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <AdminPanel
                products={products}
                orders={[]}
                customers={[]}
                onBackToStore={() => navigate("/")}
              />
            </AdminRoute>
          }
        />

        {/* Redirect root to sign-in if not authenticated, handled by ProtectedRoute */}
        <Route path="*" element={<Navigate to="/sign-in" replace />} />
      </Routes>

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}

      {!isAuthPage && !isAdminPage && <Footer />}
    </>
  );
}

function SearchResults({
  query,
  results,
  onOpenModal,
  onSelectProduct,
}: {
  query: string;
  results: Product[];
  onOpenModal: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}) {
  return (
    <section className="shop-section">
      <h2 className="shop-title">Search results for "{query}"</h2>
      {results.length > 0 ? (
        <div className="shop-grid">
          {results.map((product) => (
            <Card
              key={product.id}
              title={product.title}
              description={product.description}
              price={`$${product.price.toFixed(2)}`}
              image={product.image}
              buttonLabel="Add to Cart"
              onButtonClick={() => onOpenModal(product)}
              onInfoClick={() => onSelectProduct(product)}
            />
          ))}
        </div>
      ) : (
        <p style={{ color: "#4b5563", marginTop: "16px", padding: "0 24px" }}>
          No products found for "{query}".
        </p>
      )}
    </section>
  );
}

function ProductDetailsRoute({
  products,
  onBack,
  onAddToCart,
}: {
  products: Product[];
  onBack: () => void;
  onAddToCart: (product: any) => void;
}) {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Product not found</div>;
  }

  return (
    <ProductDetailsPage
      product={product}
      onBack={onBack}
      onAddToCart={onAddToCart}
      onSelectProduct={(p: Product) => navigate(`/product/${p.id}`)}
      relatedProducts={products}
    />
  );
}

export default App;