const express = require('express');
const Stripe = require('stripe');

const router = express.Router();

router.post('/create-checkout-session', async (req, res) => {
  const { amount, successUrl, cancelUrl } = req.body;

  const apiKey = process.env.STRIPE_SECRET_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Payment processor is not configured: set STRIPE_SECRET_KEY in the server .env' });
  }

  if (!apiKey.startsWith('sk_')) {
    return res.status(500).json({ error: 'STRIPE_SECRET_KEY must be a secret key (starts with sk_), not a publishable pk_' });
  }

  const stripe = new Stripe(apiKey);
  const paise = Number(amount);

  // Stripe requires the total to be at least ~50 cents USD; ₹50 covers that.
  if (!Number.isFinite(paise) || paise < 5000) {
    return res.status(400).json({ error: 'Amount must be at least ₹50' });
  }

  try {
    const productImage = `${process.env.CLIENT_URL || 'http://localhost:3000'}/logo192.png`;
    // Stripe Checkout only renders the product name prominently; include the tagline there.
    const productName = 'Paw Finds : The Pet Adoption & Management System — Adopt • Care • Love — Every paw deserves a home';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      // Card only per request
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: productName,
              images: [productImage]
            },
            unit_amount: Math.round(paise)
          },
          quantity: 1
        }
      ],
      metadata: {
        userId: req.user ? String(req.user._id) : 'unknown'
      },
      success_url: successUrl || `${process.env.CLIENT_URL || 'http://localhost:3000'}/payment-success`,
      cancel_url: cancelUrl || `${process.env.CLIENT_URL || 'http://localhost:3000'}/payment`
    });

    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('Stripe session error', {
      message: error.message,
      code: error.code,
      type: error.type,
      requestId: error.requestId,
    });

    const isProd = process.env.NODE_ENV === 'production';
    return res.status(500).json({
      error: 'Unable to start payment right now',
      detail: isProd ? undefined : error.message,
      code: isProd ? undefined : error.code,
      requestId: isProd ? undefined : error.requestId,
    });
  }
});

module.exports = router;

