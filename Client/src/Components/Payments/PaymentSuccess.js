import React from "react";
import { Link } from "react-router-dom";

const PaymentSuccess = () => {
  return (
    <section className="payment-wrapper">
      <div className="payment-card payment-success-card">
        <p className="payment-eyebrow">Thank you</p>
        <h2>Payment confirmed</h2>
        <p className="payment-copy">
          We&apos;ve recorded your contribution. A confirmation email will arrive via Stripe.
          Your support keeps our pets healthy while they find their families.
        </p>
        <div className="payment-success-actions">
          <Link to="/pets" className="Home-button payment-button">Meet more pets</Link>
          <Link to="/" className="ghost-link">Return home</Link>
        </div>
      </div>
    </section>
  );
};

export default PaymentSuccess;
