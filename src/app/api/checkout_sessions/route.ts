import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {

    const userSession = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})
  try {
    // Get custom amount from frontend
    const body = await req.json();

    const amount = Number(body.amount);

    // Validate amount
    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > 10000 ||
      !/^\d+(\.\d{1,2})?$/.test(String(body.amount))
    ) {
      return NextResponse.json(
        { error: "Please enter a valid amount." },
        { status: 400 }
      );
    }

    const amountInCents = Math.round(amount * 100);

    const origin = process.env.BETTER_AUTH_URL;

    if (!origin) {
      throw new Error("Website URL is not configured.");
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",

            product_data: {
              name: "Community Donation",
              description: "Community funding contribution",
            },

            // Dynamic custom amount
            unit_amount: amountInCents,
          },

          quantity: 1,
        },
      ],

      mode: "payment",
      customer_email: userSession?.user.email,

      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${origin}/cancel`,

      metadata: {
        payment_type: "community_donation",
        donation_amount: String(amount),
      },

      submit_type: "donate",
    });

    // Return checkout URL to frontend
    return NextResponse.json({
      success: true,
      url: session.url,
    });

  } catch (err) {
    console.error("Stripe Checkout Error:", err);

    const error =
      err instanceof Error ? err.message : "Payment failed";

    return NextResponse.json(
      { error },
      { status: 500 }
    );
  }
}
