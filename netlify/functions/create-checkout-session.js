
const Stripe = require("stripe");

const allowedOrigins = [
  "https://www.kellysgolftours.com",
];


exports.handler = async function (event) {
  const origin = event.headers.origin || "";

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "https://www.kellysgolftours.com",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };

  console.log("Request received:", {
    method: event.httpMethod,
    origin: origin
  });

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers,
      body: ""
    };
  }

  if (origin && !allowedOrigins.includes(origin)) {
    return {
      statusCode: 403,
      headers,
      body: JSON.stringify({ error: "Website not authorised" })
    };
  }
  
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { membership, quantity, event: golfEvent } =
      JSON.parse(event.body || "{}");

    const number = Number(quantity);

    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > 12
    ) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Select 1 to 12 golfers." })
      };
    }

    if (
  membership !== "annual" &&
  (
    typeof golfEvent !== "string" ||
    golfEvent.length < 1 ||
    golfEvent.length > 100
  )
) {
  return {
    statusCode: 400,
    headers,
    body: JSON.stringify({ error: "Please select an event." })
  };
}
   
    let priceId;

  if (membership === "member") {
  priceId = process.env.STRIPE_MEMBER_PRICE_ID;
} else if (membership === "nonmember") {
  priceId = process.env.STRIPE_NONMEMBER_PRICE_ID;
} else if (membership === "annual") {
  priceId = process.env.STRIPE_ANNUAL_PRICE_ID;
} else {
  return {
    statusCode: 400,
    headers,
    body: JSON.stringify({ error: "Invalid membership type." })
  };
}

    if (!priceId || !process.env.STRIPE_SECRET_KEY) {
      throw new Error("Stripe settings are missing.");
    }

    const session = await stripe.checkout.sessions.create({
      mode: membership === "annual" ? "subscription" : "payment",
      line_items: [{ price: priceId, quantity: number }],
      metadata: {
        golf_event: golfEvent,
        membership: membership,
        golfers: String(number)
      },
      success_url: process.env.SUCCESS_URL,
      cancel_url: process.env.CANCEL_URL
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ url: session.url })
    };

  } catch (error) {
    console.error("Stripe checkout error:", error.message);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Unable to create payment. Please try again."
      })
    };
  }
};
