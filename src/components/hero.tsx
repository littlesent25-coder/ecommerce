import "../styling/hero.css";

interface HeroProps {
  onShopClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <main className="hero-section">
      <div className="hero-content">
        <p className="hero-eyebrow">Premium Ecommerce Experience</p>
        <h1 className="hero-title">Shop with confidence.</h1>
        <h1 className="hero-title">Discover what fits your life.</h1>
        <p className="hero-copy">
          Explore your favorite products, get curated recommendations, and enjoy a clean, modern shopping experience.
        </p>

        <div className="hero-actions">
          <button className="hero-button hero-button-primary" onClick={onShopClick}>Start Shopping</button>
          {/* <button className="hero-button hero-button-secondary" onClick={onShopClick}>Browse Collections</button> */}
        </div>
      </div>
    </main>
  );
};

export default Hero;
