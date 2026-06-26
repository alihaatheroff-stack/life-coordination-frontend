import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  type ProfessionalRecord,
  type ServiceRecord,
  fetchProfessional,
  fetchService,
} from "@/services/servicesApi";

export function useServiceDetail(serviceId: string | undefined) {
  const { toast } = useToast();
  const [service, setService] = useState<ServiceRecord | null>(null);
  const [professional, setProfessional] = useState<ProfessionalRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!serviceId) return;

    void (async () => {
      try {
        const serviceData = await fetchService(serviceId);
        setService(serviceData);

        if (serviceData) {
          const professionalData = await fetchProfessional(serviceData.professional_id);
          setProfessional(professionalData);
        }
      } catch (error) {
        console.error("Error fetching service data:", error);
        toast({
          title: "Error",
          description: "Failed to load service details",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [serviceId, toast]);

  return { service, professional, loading };
}
