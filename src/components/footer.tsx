import "../styling/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">Ecommerce</span>
          <p className="footer-copy">
            Shop smarter with personalized recommendations, fast shipping, and 24/7 support.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Support</h3>
            <ul>
              <li><a href="#">Customer Care</a></li>
              <li><a href="#">Track My Order</a></li>
              <li><a href="#">Shipping Info</a></li>
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Return Policy</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ecommerce. All rights reserved.</p>
        <div className="footer-social">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">FAQ</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
