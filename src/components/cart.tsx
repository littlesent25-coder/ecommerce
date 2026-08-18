import { type FC } from "react";
import { Trash2, Plus, Minus, MessageCircle } from "lucide-react";
import type { CartItem } from "../App";
import "../styling/cart.css";

interface CartProps {
  items: CartItem[];
  onRemove: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onBackShop: () => void;
}

const Cart: FC<CartProps> = ({ items, onRemove, onUpdateQuantity, onBackShop}) => {
  
  
  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const price = parseFloat(item.price.replace("$", ""));
      return total + price * item.quantity;
    }, 0);
  };

  const generateWhatsAppMessage = () => {
    const itemList = items
      .map((item) => `- ${item.title} x${item.quantity} @ ${item.price}`)
      .join("\n");
    const total = calculateTotal().toFixed(2);
    return encodeURIComponent(
      `Hi! I'd like to place an order:\n\n${itemList}\n\nTotal: $${total}`
    );
  };

  const handleWhatsAppOrder = () => {
    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/2349047867135?text=${message}`, "_blank");
  };

  if (items.length === 0) {
    return (
      <section className="cart-section">
        <div className="cart-container">
          <h2 className="cart-title">Shopping Cart</h2>
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button className="continue-shopping" onClick={onBackShop}>
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  const total = calculateTotal();

  return (
    <section className="cart-section">
      <div className="cart-container">
        <h2 className="cart-title">Shopping Cart</h2>

        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-image" />

                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p className="cart-item-price">{item.price}</p>
                </div>

                <div className="cart-item-quantity">
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span className="summary-label">Subtotal:</span>
              <span className="summary-value">${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Shipping:</span>
              <span className="summary-value">Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span className="summary-label">Total:</span>
              <span className="summary-value">${total.toFixed(2)}</span>
            </div>

            <button className="place-order-btn" onClick={handleWhatsAppOrder}>
              <MessageCircle size={20} />
              Place Order via WhatsApp
            </button>

            <button className="continue-shopping-btn" onClick={onBackShop}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
