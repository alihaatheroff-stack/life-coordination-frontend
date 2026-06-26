import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { checkAdminRole } from "@/services/admin/adminApi";
import {
  type PendingDocument,
  approveDocument,
  fetchPendingDocuments,
  getDocumentPublicUrl,
  rejectDocument,
} from "@/services/admin/documentReviewApi";
import { getCurrentUserId } from "@/services/messagesApi";

export function useAdminDocumentReview() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<PendingDocument[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadPendingDocuments = useCallback(async () => {
    try {
      const data = await fetchPendingDocuments();
      setDocuments(data);
    } catch (error) {
      console.error("Error loading documents:", error);
      toast.error("Failed to load documents");
    }
  }, []);

  useEffect(() => {
    const checkAdminAndLoadDocuments = async () => {
      try {
        const userId = await getCurrentUserId();

        if (!userId) {
          navigate("/dashboard");
          return;
        }

        const hasAdminRole = await checkAdminRole(userId);

        if (!hasAdminRole) {
          toast.error("Access denied", {
            description: "You don't have permission to access this page",
          });
          navigate("/dashboard");
          return;
        }

        setIsAdmin(true);
        await loadPendingDocuments();
      } catch (error) {
        console.error("Error in admin check:", error);
        toast.error("Access denied");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    void checkAdminAndLoadDocuments();
  }, [navigate, loadPendingDocuments]);

  const handleApprove = async (docId: string) => {
    setActionLoading(docId);
    try {
      const userId = await getCurrentUserId();
      await approveDocument(docId, userId ?? undefined);
      toast.success("Document approved");
      setDocuments((docs) => docs.filter((d) => d.id !== docId));
    } catch (error) {
      console.error("Error approving document:", error);
      toast.error("Failed to approve document");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (docId: string) => {
    setActionLoading(docId);
    try {
      const userId = await getCurrentUserId();
      await rejectDocument(docId, userId ?? undefined);
      toast.success("Document rejected");
      setDocuments((docs) => docs.filter((d) => d.id !== docId));
    } catch (error) {
      console.error("Error rejecting document:", error);
      toast.error("Failed to reject document");
    } finally {
      setActionLoading(null);
    }
  };

  return {
    isAdmin,
    loading,
    documents,
    actionLoading,
    getPublicUrl: getDocumentPublicUrl,
    handleApprove,
    handleReject,
  };
}
