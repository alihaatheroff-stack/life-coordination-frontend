import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, Cloud, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  getStorySubmitContext,
  getChapterSubmitErrorMessage,
  chapterHasAiContent,
  submitStoryChapter,
  type WriterChapter,
} from "@/services/lcChapterService";
import { syncStoryChapterToDrive } from "@/services/lcStoryDriveService";
import {
  STORY_PERSPECTIVE_DRIVE_FILES,
  buildPerspectiveHtml,
  type UserStoryPerspectives,
} from "@/services/lcStoryPerspectivesService";
import { getPlatformUser } from "@/services/supabaseAuthSync";

type StoryChapterPanelProps = {
  storyDocId: string;
  chapterTitle: string;
  getStoryHtml: () => string;
  driveFolderId?: string | null;
  onFolderCreated: (folderId: string) => void;
  onBeforeSubmit?: () => Promise<void>;
};

export function StoryChapterPanel({
  storyDocId,
  chapterTitle,
  getStoryHtml,
  driveFolderId,
  onFolderCreated,
  onBeforeSubmit,
}: StoryChapterPanelProps) {
  const navigate = useNavigate();
  const [generating, setGenerating] = useState(false);
  const [writerChapter, setWriterChapter] = useState<WriterChapter | null>(null);
  const [userFields, setUserFields] = useState<UserStoryPerspectives>({
    readers_take: "",
    now_what: "",
    reframe: "",
  });

  const handleSubmit = async () => {
    const previewText = getStoryHtml().replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!previewText) {
      toast.error("Write your raw story before submitting.");
      return;
    }

    if (previewText.length < 10) {
      toast.error("Write at least 10 characters for your raw story.");
      return;
    }

    setGenerating(true);
    try {
      await onBeforeSubmit?.();
      const storyHtml = getStoryHtml();
      const storyText =
        storyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "";

      if (!storyText.trim()) {
        toast.error("Write your raw story before submitting.");
        return;
      }

      const user = await getPlatformUser();
      const context = await getStorySubmitContext();

      const chapter = await submitStoryChapter({
        story_raw: storyText,
        chapter_title: chapterTitle,
        doctrine: context.doctrine,
        life_state: context.life_state,
        wlb_category: context.wlb_category,
        userPerspectives: userFields,
      });

      setWriterChapter(chapter);

      if (!chapterHasAiContent(chapter)) {
        toast.warning(
          "Story saved, but AI perspectives are empty. Ask your admin to check DEEPSEEK_API_KEY on the server."
        );
      }

      try {
        const { folderId, folderName } = await syncStoryChapterToDrive({
          userId: user.id,
          storyDocId,
          chapterTitle,
          storyHtml,
          writerChapter: chapter,
          userPerspectives: userFields,
          existingFolderId: driveFolderId,
        });

        onFolderCreated(folderId);
        toast.success(`Saved to LC Drive folder "${folderName}".`);
      } catch (driveError) {
        console.error(driveError);
        toast.warning(
          "Perspectives are shown below, but LC Drive sync failed. Deploy the lc-documents edge function and submit again."
        );
      }
    } catch (error) {
      console.error(error);
      toast.error(getChapterSubmitErrorMessage(error));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="border-t border-black bg-white px-4 py-4 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-foreground">Story perspectives</h2>
            <p className="text-sm text-muted-foreground">
              Submit your raw story to generate AI perspectives and save everything to LC Drive.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {driveFolderId ? (
              <Button variant="outline" size="sm" className="border-black" onClick={() => navigate(`/drive?folder=${driveFolderId}`)}>
                <Cloud className="mr-2 h-4 w-4" />
                Open in Drive
              </Button>
            ) : null}
            <Button size="sm" onClick={() => void handleSubmit()} disabled={generating} className="gap-2">
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {generating ? "Generating…" : "Submit & Generate"}
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="readers_take">Reader&apos;s Take (optional)</Label>
            <Textarea
              id="readers_take"
              value={userFields.readers_take}
              onChange={(e) => setUserFields((prev) => ({ ...prev, readers_take: e.target.value }))}
              placeholder="What might a reader learn from your story?"
              className="min-h-[88px] border-black bg-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="now_what">Now What (optional)</Label>
            <Textarea
              id="now_what"
              value={userFields.now_what}
              onChange={(e) => setUserFields((prev) => ({ ...prev, now_what: e.target.value }))}
              placeholder="What is one step you can take this week?"
              className="min-h-[88px] border-black bg-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reframe">Re-frame (optional)</Label>
            <Textarea
              id="reframe"
              value={userFields.reframe}
              onChange={(e) => setUserFields((prev) => ({ ...prev, reframe: e.target.value }))}
              placeholder="What do you understand now that you could not then?"
              className="min-h-[88px] border-black bg-white"
            />
          </div>
        </div>

        {writerChapter ? (
          <Card className="border-black bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Generated perspectives</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {STORY_PERSPECTIVE_DRIVE_FILES.map((file) => {
                const html = buildPerspectiveHtml(file.key, writerChapter, userFields);
                return (
                  <Collapsible key={file.key}>
                    <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border border-black bg-white px-3 py-2 text-left text-sm font-medium">
                      <span>{file.title}</span>
                      <ChevronDown className="h-4 w-4" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="px-3 pt-2 pb-3">
                      <div
                        className="prose prose-sm max-w-none text-sm text-foreground"
                        dangerouslySetInnerHTML={{
                          __html: html || "<p><em>No content returned for this section.</em></p>",
                        }}
                      />
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
