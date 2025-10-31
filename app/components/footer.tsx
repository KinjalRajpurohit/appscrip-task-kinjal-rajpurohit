'use client';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-section footer-left">
          <img src="/icons/Logo.svg" alt="Shop.co Logo" className="footer-logo" />
          <p className="footer-desc">
            We bring you the best curated collection of lifestyle and fashion products — modern, affordable, and stylish.
          </p>
          <h4 className="follow-title">Follow Us</h4>
          <div className="social-icons">
            <img src="/icons/Insta.svg" alt="Instagram" />
            <img src="/icons/a.svg" alt="LinkedIn" />
          </div>
        </div>

        {/* Middle Sections */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Affiliates</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-section footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Join our newsletter to get updates on new products and offers.</p>
          <form className="footer-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
          <div className="payment-icons">
            <img src="/icons/gpay.svg" alt="GPay" />
            <img src="/icons/mastercard.svg" alt="Mastercard" />
            <img src="/icons/paypal.svg" alt="PayPal" />
            <img src="/icons/amex.svg" alt="Amex Pay" />
            <img src="/icons/applepay.svg" alt="Apple Pay" />
            <img src="/icons/opay.svg" alt="O Pay" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Shop.co. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
