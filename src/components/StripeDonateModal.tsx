import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

const PRESET_AMOUNTS_CENTS = [500, 1000, 2500, 5000, 10000]; // $5, $10, $25, $50, $100
const MIN_CENTS = 50;
const MAX_CENTS = 9999999;

function DonatePaymentForm({
  clientSecret,
  onSuccess,
  onCancel,
}: {
  clientSecret: string;
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    if (!stripe || !elements) return;
    setLoading(true);
  
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });
  
    setLoading(false);
  
    if (error) {
      toast({
        title: "Payment failed",
        description: error.message ?? "Something went wrong.",
        variant: "destructive",
      });
      return;
    }
  
    if (paymentIntent?.status === "succeeded") {
      toast({
        title: "Thank you!",
        description: "Your donation was successful.",
        variant: "default",
      });
      onSuccess();
    }
  };
  

  return (
    <div className="space-y-6">
      <PaymentElement
        options={{
          layout: "tabs",
          
          // radios: true,
          // spacedAccordionItems: true,
        }}
      />
      <DialogFooter className="flex gap-2 sm:gap-0">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          disabled={!stripe || loading}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handlePay();
          }}
        >
          {loading ? "Processing…" : "Pay now"}
        </Button>
      </DialogFooter>
    </div>
  );
}

export function StripeDonateModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAmountCents, setSelectedAmountCents] = useState<number>(500);
  const [customAmountDollars, setCustomAmountDollars] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (!open) {
      setClientSecret(null);
      setError(null);
      setSelectedAmountCents(500);
      setCustomAmountDollars("");
      return;
    }
    if (!stripePublishableKey) {
      setError("Stripe is not configured. Add VITE_STRIPE_PUBLISHABLE_KEY to enable payments.");
      return;
    }
  }, [open]);

  const getAmountCents = (): number => {
    if (customAmountDollars.trim() === "") return selectedAmountCents;
    const parsed = parseFloat(customAmountDollars.replace(/[^0-9.]/g, ""));
    if (Number.isNaN(parsed) || parsed <= 0) return selectedAmountCents;
    return Math.round(parsed * 100);
  };

  const handleContinueToPayment = async () => {
    const amountCents = Math.min(Math.max(getAmountCents(), MIN_CENTS), MAX_CENTS);
    if (amountCents < MIN_CENTS) {
      toast({
        title: "Invalid amount",
        description: `Minimum donation is $${(MIN_CENTS / 100).toFixed(2)}.`,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke<{ clientSecret?: string; error?: string }>(
        "create-payment-intent",
        { body: { amount_cents: amountCents } }
      );
      if (fnError) throw fnError;
      if (data?.clientSecret) {
        setClientSecret(data.clientSecret);
      } else {
        throw new Error(data?.error ?? "No client secret returned");
      }
    } catch (err: unknown) {
      const rawMessage = err instanceof Error ? err.message : "Failed to start payment.";
      const isEdgeUnreachable =
        rawMessage.includes("Failed to send a request to the Edge Function") ||
        rawMessage.includes("fetch failed") ||
        rawMessage.includes("NetworkError");
      const message = isEdgeUnreachable
        ? "Cannot reach the payment server. Deploy the Edge Function: supabase functions deploy create-payment-intent (and set STRIPE_SECRET_KEY in Supabase Dashboard > Edge Functions > Secrets). For local dev, run: supabase functions serve."
        : rawMessage;
      setError(message);
      toast({
        title: "Payment unavailable",
        description: isEdgeUnreachable
          ? "Edge Function not reachable. Deploy it or run supabase functions serve locally."
          : "Backend may not be configured. Add a create-payment-intent Supabase function and STRIPE_SECRET_KEY.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    setClientSecret(null);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const options = clientSecret
    ? { clientSecret, appearance: { theme: "stripe" as const } }
    : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Support the mission</DialogTitle>
          <DialogDescription>
            Your donation helps us serve the community. Payment is secure and processed by Stripe.
          </DialogDescription>
        </DialogHeader>
        {!stripePublishableKey && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            Add <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">VITE_STRIPE_PUBLISHABLE_KEY</code> to your
            environment to enable Stripe payments.
          </div>
        )}
        {stripePublishableKey && error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}
        {stripePublishableKey && loading && !clientSecret && !error && (
          <div className="py-8 text-center text-muted-foreground">Preparing payment form…</div>
        )}
        {stripePublishableKey && clientSecret && options && stripePromise && (
          <Elements stripe={stripePromise} options={options}>
            <DonatePaymentForm
              clientSecret={clientSecret}
              onSuccess={handleSuccess}
              onCancel={handleCancel}
            />
          </Elements>
        )}
        {stripePublishableKey && !loading && !clientSecret && !error && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Choose amount</Label>
              <div className="flex flex-wrap gap-2">
                {PRESET_AMOUNTS_CENTS.map((cents) => (
                  <Button
                    key={cents}
                    type="button"
                    variant={selectedAmountCents === cents && !customAmountDollars.trim() ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setSelectedAmountCents(cents);
                      setCustomAmountDollars("");
                    }}
                  >
                    ${(cents / 100).toFixed(0)}
                  </Button>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="custom-amount">Other amount ($)</Label>
                <Input
                  id="custom-amount"
                  type="number"
                  min="0.50"
                  step="0.01"
                  placeholder="e.g. 25.00"
                  value={customAmountDollars}
                  onChange={(e) => setCustomAmountDollars(e.target.value)}
                  onFocus={() => setCustomAmountDollars((v) => v || "")}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleContinueToPayment} disabled={loading || getAmountCents() < MIN_CENTS}>
                Continue to payment — ${(getAmountCents() / 100).toFixed(2)}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
