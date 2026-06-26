import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { isStoryChapterContent } from "@/services/lcDocsService";
import { getLCDocument } from "@/services/lcOfficeService";
import Document from "./Document";
import StoryPast from "./StoryPast";

export default function StoryDocumentRoute() {
  const { id } = useParams();
  const [mode, setMode] = useState<"loading" | "story" | "document">("loading");

  useEffect(() => {
    if (!id) {
      setMode("story");
      return;
    }

    if (id.startsWith("dev-doc-")) {
      setMode("document");
      return;
    }

    let cancelled = false;

    void getLCDocument(id).then((doc) => {
      if (cancelled) return;
      if (doc && isStoryChapterContent(doc.content)) {
        setMode("story");
      } else {
        setMode("document");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (mode === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-[#3F3697]" />
      </div>
    );
  }

  if (mode === "story") {
    return <StoryPast />;
  }

  return <Document />;
}
