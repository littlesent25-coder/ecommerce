import { type FC, useState } from "react";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import type { CartItem } from "../App";
import "../styling/product-page.css";

// Define ShopItem type locally (not exported from shop.tsx)
interface ShopItem {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  images?: string[];
  colors?: string[];
  sizes?: string[];
}

interface ProductPageProps {
  product: ShopItem;
  onBack: () => void;
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
}

const ProductPage: FC<ProductPageProps> = ({ product, onBack, onAddToCart }) => {
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.[0]
  );
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    setAdding(true);

    const variantParts: string[] = [];
    if (selectedColor) variantParts.push(selectedColor);
    if (selectedSize) variantParts.push(`Size ${selectedSize}`);
    const variantSuffix = variantParts.length > 0 ? ` (${variantParts.join(", ")})` : "";

    const variantId =
      product.id +
      (selectedColor ? `-${selectedColor}` : "") +
      (selectedSize ? `-${selectedSize}` : "");

    onAddToCart?.({
      id: variantId,
      title: `${product.title}${variantSuffix}`,
      price: product.price,
      image: images[activeImage],
    });

    setTimeout(() => setAdding(false), 600);
  };

  return (
    <section className="product-page-section">
      <button className="product-page-back" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Shop
      </button>

      <div className="product-page-content">
        <div className="product-page-gallery">
          <div className="product-page-main-image">
            <img src={images[activeImage]} alt={product.title} />
          </div>
          <div className="product-page-thumbs">
            {images.map((_img: string, index: number) => (
              <button
                key={index}
                type="button"
                className={`product-page-thumb ${activeImage === index ? "active" : ""}`}
                onClick={() => setActiveImage(index)}
                aria-label={`Show image ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="product-page-info">
          <h2 className="product-page-title">{product.title}</h2>
          <p className="product-page-price">{product.price}</p>
          <p className="product-page-description">{product.description}</p>

          {product.colors && product.colors.length > 0 && (
            <div className="product-page-option-group">
              <span className="product-page-option-label">Color</span>
              <div className="product-page-options">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    type="button"
                    className={`product-page-option ${selectedColor === color ? "active" : ""}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="product-page-option-group">
              <span className="product-page-option-label">Size</span>
              <div className="product-page-options">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    type="button"
                    className={`product-page-option ${selectedSize === size ? "active" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className={`product-page-add-btn ${adding ? "product-page-add-btn--adding" : ""}`}
            onClick={handleAddToCart}
            disabled={adding}
          >
            <ShoppingCart size={20} />
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductPage;