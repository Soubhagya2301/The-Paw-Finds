import React, { useState } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";

const presetAmounts = [500, 1000, 1500]; // rupees

const Payment = () => {
  const { user } = useAuthContext();
  const [amount, setAmount] = useState(presetAmounts[1]);
  const [customAmount, setCustomAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [qrError, setQrError] = useState(false);
  const qrSrc = process.env.REACT_APP_QR_URL || "/phonepe-qr.png";

  const selectAmount = (value) => {
    setAmount(value);
    setCustomAmount("");
  };

  const handleCustomAmount = (event) => {
    const value = event.target.value;
    setCustomAmount(value);
    if (value === "") {
      setAmount("");
      return;
    }
    const numericValue = Number(value);
    if (!Number.isNaN(numericValue)) {
      setAmount(numericValue);
    }
  };

  const startCheckout = async (event) => {
    event.preventDefault();
    setError(null);

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 10) {
      setError("Enter at least ₹10 to continue");
      return;
    }

    setIsSubmitting(true);

    try {
      const paise = Math.round(numericAmount * 100);
      const response = await fetch(`${process.env.REACT_APP_API_URL}/payments/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          amount: paise,
          successUrl: `${window.location.origin}/payment-success`,
          cancelUrl: `${window.location.origin}/payment`,
          customerEmail: user.email
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to start checkout');
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="payment-wrapper">
      <div className="payment-card">
        <p className="payment-eyebrow">Secure checkout</p>
        <h2>Support a pet&apos;s adoption journey</h2>
        <p className="payment-copy">
          Your contribution (in INR) helps us cover vaccinations, food, and transport for pets waiting to be adopted.
          You&apos;ll be redirected to Stripe to complete payment.
        </p>

        <div className="amount-pills">
          {presetAmounts.map((value) => (
            <button
              key={value}
              type="button"
              className={`amount-pill ${amount === value ? 'active' : ''}`}
              onClick={() => selectAmount(value)}
            >
              ₹{value}
            </button>
          ))}
        </div>

        <form className="payment-form" onSubmit={startCheckout}>
          <label htmlFor="customAmount">Or enter a custom amount (INR)</label>
          <div className="custom-amount">
            <span>₹</span>
            <input
              id="customAmount"
              type="number"
              min="10"
              step="10"
              placeholder="500"
              value={customAmount}
              onChange={handleCustomAmount}
            />
          </div>
          <button className="Home-button payment-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating checkout...' : `Donate ₹${numericDisplay(amount)}`}
          </button>
        </form>

        {error && <p className="payment-error">{error}</p>}
        <p className="payment-helper">Use Stripe test cards while keys are in test mode (e.g. 4242 4242 4242 4242).</p>

        <div className="payment-qr">
          <div className="payment-qr-text">
            <p className="payment-eyebrow">Or scan to pay (UPI)</p>
            <p className="payment-copy">
              Open any UPI app (PhonePe, Google Pay, Paytm) and scan this QR to donate in INR.
            </p>
          </div>
          {!qrError ? (
            <img
              src={qrSrc}
              alt="PhonePe donation QR"
              onError={() => setQrError(true)}
              loading="lazy"
            />
          ) : (
            <p className="payment-error">
              QR image not found. Set REACT_APP_QR_URL to an image URL or place your file at <code>Client/public/phonepe-qr.png</code>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

const numericDisplay = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return '0';
  return parsed.toFixed(parsed % 1 === 0 ? 0 : 2);
};

export default Payment;
