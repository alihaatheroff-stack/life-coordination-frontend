import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { LeftSidebarRail, LeftSidebarToggle } from "@/components/layout/LeftSidebarToggle";
import { StorySectionsProvider } from "@/components/story/StorySectionsContext";
import {
  StorySectionsRail,
  StorySectionsToggle,
} from "@/components/story/StorySectionsToggle";
import { StoryChapterEditor } from "@/components/story/StoryChapterEditor";
import { StoryChapterChip } from "@/components/story/StoryChapterChip";
import {
  createNewStoryChapterDoc,
  findOrCreateStoryChapterDoc,
} from "@/services/lcStoryChapterService";
import { getLCDocument } from "@/services/lcOfficeService";
import { toast } from "sonner";

function chapterNumberFromTitle(title: string) {
  const match = title.match(/chapter\s*(\d+)/i);
  return match ? Number(match[1]) : 1;
}

export default function StoryPast() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const [docId, setDocId] = useState<string | null>(routeId ?? null);
  const [chapterNumber, setChapterNumber] = useState(1);
  const [chapterTitle, setChapterTitle] = useState("Chapter 1");
  const [loading, setLoading] = useState(!routeId);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      try {
        const doc = await findOrCreateStoryChapterDoc(routeId);
        if (cancelled) return;

        setDocId(doc.id);
        setChapterTitle(doc.title || "Chapter 1");
        setChapterNumber(chapterNumberFromTitle(doc.title || "Chapter 1"));

        if (!routeId && doc.id) {
          navigate(`/document/${doc.id}`, { replace: true });
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) toast.error("Could not open your story chapter");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void init();
    return () => {
      cancelled = true;
    };
  }, [routeId, navigate]);

  useEffect(() => {
    if (!routeId) return;

    let cancelled = false;
    setDocId(routeId);

    void getLCDocument(routeId).then((doc) => {
      if (cancelled || !doc) return;
      setChapterTitle(doc.title || "Chapter 1");
      setChapterNumber(chapterNumberFromTitle(doc.title || "Chapter 1"));
    });

    return () => {
      cancelled = true;
    };
  }, [routeId]);

  const handleTitleChange = useCallback((title: string) => {
    setChapterTitle(title);
    setChapterNumber(chapterNumberFromTitle(title));
  }, []);

  const handleAddChapter = useCallback(
    async (title: string) => {
      try {
        const doc = await createNewStoryChapterDoc(title);
        setChapterTitle(title);
        setChapterNumber(chapterNumberFromTitle(title));
        navigate(`/document/${doc.id}`);
        toast.success(`${title} created`);
      } catch (error) {
        console.error(error);
        toast.error("Could not create chapter");
      }
    },
    [navigate]
  );

  const chapterChip = (
    <StoryChapterChip
      title={chapterTitle}
      onTitleChange={handleTitleChange}
      onAddChapter={handleAddChapter}
    />
  );

  if (loading || !docId) {
    return (
      <StorySectionsProvider>
        <PageLayout showFooter={false} plainWhiteBackground topBarActions={chapterChip}>
          <div className="flex min-h-[50vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#3F3697]" />
          </div>
        </PageLayout>
      </StorySectionsProvider>
    );
  }

  return (
    <StorySectionsProvider>
      <PageLayout showFooter={false} plainWhiteBackground topBarActions={chapterChip}>
        <LeftSidebarToggle />
        <StorySectionsToggle />
        <LeftSidebarRail>
          <StorySectionsRail>
            <StoryChapterEditor
              docId={docId}
              chapterNumber={chapterNumber}
              title={chapterTitle}
              onTitleChange={handleTitleChange}
            />
          </StorySectionsRail>
        </LeftSidebarRail>
      </PageLayout>
    </StorySectionsProvider>
  );
}
