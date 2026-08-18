import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import Card from "./card";
import type { Product, CartItem } from "../App";

interface ProductCardsProps {
  products: Product[];
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
  onOpenModal?: (product: Product) => void;
}

const ProductCards: FC<ProductCardsProps> = ({
  products,
  onOpenModal
}) => {
  const navigate = useNavigate();
  const repeatedProducts = [...products, ...products];

  return (
    <section className="product-section" id="featured">
      <h2 className="product-section-title">Featured Shoes</h2>
      <div className="product-carousel">
        <div className="product-track">
          {repeatedProducts.map((product, index) => (
            <Card
              key={`${product.id}-${index}`}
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
      </div>
    </section>
  );
};

export default ProductCards;