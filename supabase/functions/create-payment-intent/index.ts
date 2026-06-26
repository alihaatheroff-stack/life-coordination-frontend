/// <reference lib="deno.ns" />

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const secretKey = Deno.env.get("STRIPE_SECRET_KEY");
  console.log("STRIPE_SECRET_KEY present:", !!secretKey);
  if (!secretKey) {
    return new Response(
      JSON.stringify({
        error:
          "STRIPE_SECRET_KEY is not configured. Add it in Supabase Dashboard > Edge Functions > Secrets.",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const amountCents = Math.min(
      Math.max(Number(body?.amount_cents) || 500, 50),
      9999999,
    );

    const form = new URLSearchParams({
      amount: String(amountCents),
      currency: "usd",
      "automatic_payment_methods[enabled]": "true",
    });

    const res = await fetch("https://api.stripe.com/v1/payment_intents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    const data = await res.json();

    if (!res.ok) {
      const msg = data?.error?.message ?? data?.error ?? "Stripe API error";
      console.error("Stripe API error:", msg);
      return new Response(JSON.stringify({ error: msg }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const clientSecret = data.client_secret;
    if (!clientSecret) {
      return new Response(
        JSON.stringify({ error: "No client_secret in Stripe response" }),
        {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    return new Response(JSON.stringify({ clientSecret }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("create-payment-intent error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to create payment intent";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
