/** Type declarations for Supabase Edge Functions (Deno). Prevents TS errors for URL imports when not using Deno extension. */
declare module "https://deno.land/std@0.168.0/http/server.ts" {
  export function serve(
    handler: (req: Request) => Response | Promise<Response>,
  ): void;
}

declare module "https://esm.sh/stripe@13.11.0?target=deno" {
  const Stripe: new (
    secretKey: string,
    options?: { apiVersion?: string },
  ) => {
    paymentIntents: {
      create(options: {
        amount: number;
        currency: string;
        automatic_payment_methods?: { enabled: boolean };
        metadata?: Record<string, string>;
      }): Promise<{ client_secret: string | null }>;
    };
  };
  export default Stripe;
}

declare const Deno: {
  env: { get(key: string): string | undefined };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};
