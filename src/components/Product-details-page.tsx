import { type FC, useState } from "react";
import { ShoppingCart, ArrowLeft, Star, Plus, Minus } from "lucide-react";
import Card from "./card";
import type { Product, CartItem } from "../App";
import "../styling/product-details-page.css";

interface ProductDetailsPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart?: (product: Omit<CartItem, "quantity">) => void;
  onSelectProduct?: (product: Product) => void;
  relatedProducts?: Product[];
}

const MAX_VISIBLE_REVIEWS = 10;

const ProductDetailsPage: FC<ProductDetailsPageProps> = ({
  product,
  onBack,
  onAddToCart,
  onSelectProduct,
  relatedProducts = [],
}) => {
  const images = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.[0]
  );
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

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
    const variantSuffix =
      variantParts.length > 0 ? ` (${variantParts.join(", ")})` : "";
    const variantId =
      product.id +
      (selectedColor ? `-${selectedColor}` : "") +
      (selectedSize ? `-${selectedSize}` : "");

    for (let i = 0; i < quantity; i++) {
      onAddToCart?.({
        id: variantId,
        title: `${product.title}${variantSuffix}`,
        price: `$${product.price.toFixed(2)}`,
        image: displayImage,
      });
    }
    setTimeout(() => setAdding(false), 600);
  };

  const fallbackReviews = [
    {
      id: "r1",
      author: "Sarah Johnson",
      rating: 5,
      comment: "Absolutely love this product! The quality exceeded my expectations.",
      date: "2024-03-15",
    },
    {
      id: "r2",
      author: "Michael Chen",
      rating: 4,
      comment: "Great value for the price. The build quality is solid.",
      date: "2024-03-10",
    },
    {
      id: "r3",
      author: "Emily Rodriguez",
      rating: 5,
      comment: "This is my third purchase and I'm still impressed.",
      date: "2024-02-28",
    },
  ];

  const reviews = product.reviews && product.reviews.length > 0
    ? product.reviews
    : fallbackReviews;

  const visibleReviews = showAllReviews
    ? reviews
    : reviews.slice(0, MAX_VISIBLE_REVIEWS);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  const exploreProducts = relatedProducts.filter((item) => item.id !== product.id);

  return (
    <section className="product-details-section">
      <button type="button" className="product-details-back" onClick={onBack}>
        <ArrowLeft size={20} />
        Back to Shop
      </button>
      <div className="product-details-content">
        <div className="product-details-gallery">
          <div className="product-details-main-image">
            <img src={displayImage} alt={product.title} />
          </div>
          <div className="product-details-thumbs">
            {images.map((img, index) => (
              <button
                key={index}
                type="button"
                className={`product-details-thumb ${
                  displayImage === img ? "active" : ""
                }`}
                onClick={() => setActiveImage(index)}
                aria-label={`Show image ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="product-details-info">
          <h1 className="product-details-title">{product.title}</h1>
          {averageRating && (
            <div className="product-details-rating">
              <Star size={16} className="star-icon" />
              <span>{averageRating}</span>
              <span className="product-details-review-count">
                ({reviews.length} reviews)
              </span>
            </div>
          )}
          <p className="product-details-price">${product.price.toFixed(2)}</p>
          <p className="product-details-description">
            {product.longDescription ?? product.description}
          </p>
          {product.colors && product.colors.length > 0 && (
            <div className="product-details-option-group">
              <span className="product-details-option-label">Color</span>
              <div className="product-details-options">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`product-details-option ${
                      selectedColor === color ? "active" : ""
                    }`}
                    onClick={() => handleColorSelect(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}
          {product.sizes && product.sizes.length > 0 && (
            <div className="product-details-option-group">
              <span className="product-details-option-label">Size</span>
              <div className="product-details-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`product-details-option ${
                      selectedSize === size ? "active" : ""
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="product-details-option-group">
            <span className="product-details-option-label">Quantity</span>
            <div className="product-details-quantity">
              <button
                type="button"
                className="product-details-quantity-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="product-details-quantity-value">{quantity}</span>
              <button
                type="button"
                className="product-details-quantity-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          <button
            type="button"
            className={`product-details-add-btn ${
              adding ? "product-details-add-btn--adding" : ""
            }`}
            onClick={handleAddToCart}
            disabled={adding}
          >
            <ShoppingCart size={20} />
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
      <div className="product-details-media-layout">
        {product.videoUrl && (
          <div className="product-details-video-section">
            <h2 className="product-details-section-title">Product Video</h2>
            <div className="product-details-video-wrapper">
              <iframe
                src={product.videoUrl}
                title={`${product.title} video`}
                allowFullScreen
                className="product-details-video"
              />
            </div>
          </div>
        )}
        <div className="product-details-reviews-section">
          <h2 className="product-details-section-title">Reviews</h2>
          {reviews.length === 0 ? (
            <p className="product-details-no-reviews">
              No reviews yet for this product.
            </p>
          ) : (
            <>
              <div className="product-details-reviews-list">
                {visibleReviews.map((review) => (
                  <div key={review.id} className="product-details-review">
                    <div className="product-details-review-header">
                      <span className="product-details-review-author">
                        {review.author}
                      </span>
                      <span className="product-details-review-rating">
                        <Star size={14} className="star-icon" />
                        {review.rating}
                      </span>
                    </div>
                    <p className="product-details-review-comment">
                      {review.comment}
                    </p>
                    <span className="product-details-review-date">
                      {review.date}
                    </span>
                  </div>
                ))}
              </div>
              {reviews.length > MAX_VISIBLE_REVIEWS && (
                <button
                  type="button"
                  className="product-details-see-all"
                  onClick={() => setShowAllReviews((prev) => !prev)}
                >
                  {showAllReviews ? "Show less" : "See all reviews"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
      {exploreProducts.length > 0 && (
        <div className="product-details-explore-section">
          <h2 className="product-details-section-title">
            Explore Your Interest
          </h2>
          <div className="shop-grid">
            {exploreProducts.map((item) => (
              <Card
                key={item.id}
                title={item.title}
                description={item.description}
                price={`$${item.price.toFixed(2)}`}
                image={item.image}
                onInfoClick={() => onSelectProduct?.(item)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDetailsPage;