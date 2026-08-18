import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import Card from "./card";
import type { Product, CartItem } from "../App";

interface RecommendedProductsProps {
  products: Product[];
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
  onOpenModal?: (product: Product) => void;
}

const RecommendedProducts: FC<RecommendedProductsProps> = ({
  products,
  onOpenModal
}) => {
  const navigate = useNavigate();

  return (
    <section className="recommended-section" id="recommended">
      <div className="recommended-heading">
        <h2 className="recommended-title">Recommended For You</h2>
      </div>
      <div className="recommended-grid">
        {products.map((product) => (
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
    </section>
  );
};

export default RecommendedProducts;