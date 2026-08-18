import { useState, type FC } from "react";
import { ShoppingCart } from "lucide-react";
import "../styling/card.css";

export interface CardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  onInfoClick?: () => void;
}

const Card: FC<CardProps> = ({
  title,
  description,
  price,
  image,
  buttonLabel,
  onButtonClick,
  onInfoClick,
}) => {
  const [adding, setAdding] = useState(false);

  const handleClick = () => {
    setAdding(true);
    onButtonClick?.();
    setTimeout(() => setAdding(false), 1000);
  };

  return (
    <div className="product-card">
      <div
        className="product-image"
        onClick={onInfoClick}
        onTouchEnd={(e) => {
          e.preventDefault();
          onInfoClick?.();
        }}
        style={{ cursor: onInfoClick ? "pointer" : undefined }}
      >
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="card-body">
        <h3
          className="product-title"
          onClick={onInfoClick}
          onTouchEnd={(e) => {
            e.preventDefault();
            onInfoClick?.();
          }}
          style={{ cursor: onInfoClick ? "pointer" : undefined }}
        >
          {title}
        </h3>
        <p
          className="product-description"
          onClick={onInfoClick}
          onTouchEnd={(e) => {
            e.preventDefault();
            onInfoClick?.();
          }}
          style={{ cursor: onInfoClick ? "pointer" : undefined }}
        >
          {description}
        </p>
        <p
          className="product-price"
          onClick={onInfoClick}
          onTouchEnd={(e) => {
            e.preventDefault();
            onInfoClick?.();
          }}
          style={{ cursor: onInfoClick ? "pointer" : undefined }}
        >
          {price}
        </p>
        {buttonLabel ? (
          <div className="card-actions">
            <button
              type="button"
              className={`card-button ${adding ? "card-button--adding" : ""}`}
              onClick={handleClick}
              disabled={adding}
            >
              <ShoppingCart className="cart-icon" size={18} />
              {adding ? "Adding..." : buttonLabel}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Card;