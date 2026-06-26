import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { type SeededPSP, seedSamplePSPs } from "@/services/seedDataApi";

export function useSeedData() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [createdPSPs, setCreatedPSPs] = useState<SeededPSP[]>([]);

  const handleSeedData = useCallback(async () => {
    setLoading(true);
    try {
      const result = await seedSamplePSPs();
      setCreatedPSPs(result.psps);
      toast({ title: "Success!", description: result.message });
    } catch (error: unknown) {
      console.error("Error seeding data:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to seed data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  return { loading, createdPSPs, handleSeedData };
}
