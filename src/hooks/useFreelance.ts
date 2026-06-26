import { useEffect, useState } from "react";
import { type FreelanceGig, fetchOpenFreelanceGigs } from "@/services/freelanceApi";

export function useFreelance() {
  const [gigs, setGigs] = useState<FreelanceGig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const data = await fetchOpenFreelanceGigs();
        setGigs(data);
      } catch (error) {
        console.error("Error fetching gigs:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { gigs, loading };
}
