import React, { useState } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";
import phonepeQr from "./phonepe-qr.jpeg";

const presetAmounts = [500, 1000, 1500];
const CURRENCY = "₹";

const Payment = () => {
  const { user } = useAuthContext();
  const [amount, setAmount] = useState(presetAmounts[1]);
  const [customAmount, setCustomAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [qrError, setQrError] = useState(false);
  const qrSrc = process.env.REACT_APP_QR_URL || phonepeQr;
  const displayedUpiId = process.env.REACT_APP_UPI_ID || "9348291949@axl";

  const selectAmount = (value) => {
    setAmount(value);
    setCustomAmount("");
  };

  const handleCustomAmount = (event) => {
    const value = event.target.value;
    setCustomAmount(value);
  };

  const getEffectiveAmount = () => {
    const custom = Number(customAmount);
    if (customAmount !== "" && Number.isFinite(custom)) return custom;
    const preset = Number(amount);
    return Number.isFinite(preset) ? preset : 0;
  };

  const startCheckout = async (event) => {
    event.preventDefault();
    setError(null);

    const numericAmount = getEffectiveAmount();
    if (!numericAmount || numericAmount < 50) {
      setError(`Enter at least ${CURRENCY}50 to continue`);
      return;
    }

    setIsSubmitting(true);

    try {
      const paise = Math.round(numericAmount * 100);
      const response = await fetch(`${process.env.REACT_APP_API_URL}/payments/create-checkout-session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          amount: paise,
          successUrl: `${window.location.origin}/payment-success`,
          cancelUrl: `${window.location.origin}/payment`,
          // Intentionally not pre-filling email so the buyer can edit on Stripe Checkout
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.error || "Unable to start checkout");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err.message || "Something went wrong");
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
          You&apos;ll be redirected to Stripe to complete payment by card or UPI. Prefer a direct UPI scan? Use the QR below.
        </p>

        <div className="amount-pills">
          {presetAmounts.map((value) => (
            <button
              key={value}
              type="button"
              className={`amount-pill ${amount === value ? "active" : ""}`}
              onClick={() => selectAmount(value)}
            >
              {CURRENCY}{value}
            </button>
          ))}
        </div>

        <div className="payment-grid">
          <div className="payment-qr">
            <div className="payment-qr-chip">UPI QR</div>
            <div className="payment-qr-text">
              <p className="payment-eyebrow">Pay instantly via UPI</p>
              <p className="payment-copy">
                Scan in PhonePe / GPay / Paytm after choosing your amount. You&apos;ll see a success screen in your UPI app.
              </p>
            </div>
            {!qrError ? (
              <img
                src={qrSrc}
                alt="UPI donation QR"
                onError={() => setQrError(true)}
                loading="lazy"
              />
            ) : (
              <p className="payment-error">
                QR image not found. Set REACT_APP_QR_URL to a valid image URL or keep <code>phonepe-qr.jpeg</code> alongside this component.
              </p>
            )}
            <p className="payment-helper subtle">
              UPI ID: <code>{displayedUpiId}</code>
              <br />
              Tip: add a note like "PawFinds donation" in your UPI app.
            </p>
          </div>

          <div className="payment-card-form">
            <div className="payment-qr-chip card-chip">Card via Stripe</div>
            <form className="payment-form" onSubmit={startCheckout}>
              <label htmlFor="customAmount">Or enter a custom amount (INR)</label>
              <div className="custom-amount">
                <span>{CURRENCY}</span>
                <input
                  id="customAmount"
                  type="number"
                  min="50"
                  step="10"
                  placeholder="500"
                  value={customAmount}
                  onChange={handleCustomAmount}
                />
              </div>
              <button className="Home-button payment-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating checkout..." : `Donate ${CURRENCY}${numericDisplay(getEffectiveAmount())}`}
              </button>
            </form>
            {error && <p className="payment-error">{error}</p>}
            <p className="payment-helper">Use Stripe test cards while keys are in test mode (e.g. 4242 4242 4242 4242).</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const numericDisplay = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "0";
  return parsed.toFixed(parsed % 1 === 0 ? 0 : 2);
};

export default Payment;
