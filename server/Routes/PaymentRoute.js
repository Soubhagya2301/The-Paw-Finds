const express = require('express');
const Stripe = require('stripe');

const router = express.Router();

router.post('/create-checkout-session', async (req, res) => {
  const { amount, successUrl, cancelUrl, customerEmail } = req.body;

  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({ error: 'Payment processor is not configured' });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const paise = Number(amount);

  if (!Number.isFinite(paise) || paise < 1000) {
    return res.status(400).json({ error: 'Amount must be at least ₹10' });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: 'PawFinds Adoption Support'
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
    console.error('Stripe session error', error);
    return res.status(500).json({ error: 'Unable to start payment right now' });
  }
});

module.exports = router;
