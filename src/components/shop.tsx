import { type FC, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../styling/shop.css";
import Card from "./card";
import type { Product, CartItem } from "../App";

export type Category = "all" | "bags" | "shoes" | "clothes" | "watches" | "jewelry" | "perfumes";

const categories: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Bags", value: "bags" },
  { label: "Shoes", value: "shoes" },
  { label: "Clothes", value: "clothes" },
  { label: "Watches", value: "watches" },
  { label: "Jewelry", value: "jewelry" },
  { label: "Perfumes", value: "perfumes" },
];

interface ShopProps {
  products: Product[];
  searchQuery?: string;
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
  onOpenModal?: (product: Product) => void;
}

const Shop: FC<ShopProps> = ({ products, searchQuery: propSearchQuery, onOpenModal }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const urlSearchQuery = searchParams.get("q") || "";
  const effectiveSearchQuery = propSearchQuery || urlSearchQuery;

  const filteredItems = products.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = !effectiveSearchQuery?.trim() ||
      [item.title, item.description, item.category]
        .join(" ")
        .toLowerCase()
        .includes(effectiveSearchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="shop-section">
      <h2 className="shop-title">Shop All Items</h2>
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`category-btn ${activeCategory === cat.value ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      {filteredItems.length > 0 ? (
        <div className="shop-grid">
          {filteredItems.map((product) => (
            <Card
              key={product.id}
              title={product.title}
              description={product.description}
              price={`$${product.price.toFixed(2)}`}
              image={product.image}
              buttonLabel="Add to Cart"
              onButtonClick={() => onOpenModal?.(product)}
              onInfoClick={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-category">
          <p>No items found. Try a different search or category.</p>
        </div>
      )}
    </section>
  );
};

export default Shop;