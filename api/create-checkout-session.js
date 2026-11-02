
const Stripe = require("stripe");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const { membership, quantity, event } = req.body || {};

    const number = Number(quantity);

    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > 12
    ) {
      return res.status(400).json({
        error: "Please select between 1 and 12 golfers."
      });
    }

    if (
      typeof event !== "string" ||
      event.length < 1 ||
      event.length > 100
    ) {
      return res.status(400).json({
        error: "Please select a golf event."
      });
    }

    let priceId;

    if (membership === "member") {
      priceId = process.env.STRIPE_MEMBER_PRICE_ID;
    } else if (membership === "nonmember") {
      priceId = process.env.STRIPE_NONMEMBER_PRICE_ID;
    } else {
      return res.status(400).json({
        error: "Invalid membership selection."
      });
    }

    if (!priceId) {
      throw new Error("Stripe Price ID is missing.");
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: priceId,
          quantity: number
        }
      ],
      metadata: {
        golf_event: event,
        membership: membership,
        golfers: String(number)
      },
      success_url: process.env.SUCCESS_URL,
      cancel_url: process.env.CANCEL_URL
    });

    return res.status(200).json({
      url: session.url
    });

  } catch (error) {
    console.error("Stripe error:", error.message);

    return res.status(500).json({
      error: "Unable to create payment. Please try again."
    });
  }
};
