import { type FC, useState } from "react";
import { ShoppingCart, X } from "lucide-react";
import type { Product, CartItem } from "../App";
import "../styling/product-modal.css";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
}

const ProductModal: FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);

  const displayImage =
    (selectedColor && product.colorImages?.[selectedColor]) ||
    images[activeImage];

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    const colorImage = product.colorImages?.[color];
    if (colorImage) {
      const idx = images.indexOf(colorImage);
      if (idx >= 0) setActiveImage(idx);
    }
  };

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
      price: `$${product.price.toFixed(2)}`,
      image: displayImage,
    });

    setTimeout(() => {
      setAdding(false);
      onClose();
    }, 600);
  };

  return (
    <div className="product-modal-backdrop" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <div className="product-modal-content">
          <div className="product-modal-gallery">
            <div className="product-modal-main-image">
              <img src={displayImage} alt={product.title} />
            </div>
            <div className="product-modal-thumbs">
              {images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  className={`product-modal-thumb ${activeImage === index && !selectedColor ? "active" : ""} ${displayImage === img ? "active" : ""}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="product-modal-info">
            <h3 className="product-modal-title">{product.title}</h3>
            <p className="product-modal-price">${product.price.toFixed(2)}</p>
            <p className="product-modal-description">{product.description}</p>
            {product.colors && product.colors.length > 0 && (
              <div className="product-modal-option-group">
                <span className="product-modal-option-label">Color</span>
                <div className="product-modal-options">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`product-modal-option ${selectedColor === color ? "active" : ""}`}
                      onClick={() => handleColorSelect(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {product.sizes && product.sizes.length > 0 && (
              <div className="product-modal-option-group">
                <span className="product-modal-option-label">Size</span>
                <div className="product-modal-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`product-modal-option ${selectedSize === size ? "active" : ""}`}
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
              className={`product-modal-add-btn ${adding ? "product-modal-add-btn--adding" : ""}`}
              onClick={handleAddToCart}
              disabled={adding}
            >
              <ShoppingCart size={20} />
              {adding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;