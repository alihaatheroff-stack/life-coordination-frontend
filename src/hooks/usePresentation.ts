import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  type PresentationSlide,
  fetchPresentation,
  updatePresentation,
} from "@/services/presentationApi";

export function usePresentation(id: string | undefined) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("Untitled Presentation");
  const [slides, setSlides] = useState<PresentationSlide[]>([
    { id: "1", title: "Slide 1", content: "" },
  ]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [saving, setSaving] = useState(false);
  const [presentMode, setPresentMode] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const persistPresentation = useCallback(
    async (showToast = false) => {
      if (!id) return;
      setSaving(true);

      try {
        await updatePresentation(id, title, slides);
        if (showToast) toast.success("Presentation saved");
      } catch {
        if (showToast) toast.error("Failed to save presentation");
      } finally {
        setSaving(false);
      }
    },
    [id, title, slides]
  );

  useEffect(() => {
    if (!id || !loaded) return;
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void persistPresentation(false);
    }, 1500);
    return () => clearTimeout(saveTimerRef.current);
  }, [title, slides, id, loaded, persistPresentation]);

  useEffect(() => {
    if (!id) return;
    setLoaded(false);

    void (async () => {
      try {
        const data = await fetchPresentation(id);
        setTitle(data.title);
        setSlides(data.slides);
        setLoaded(true);
      } catch {
        toast.error("Failed to load presentation");
        navigate("/drive");
      }
    })();
  }, [id, navigate]);

  const addSlide = () => {
    const newSlide: PresentationSlide = {
      id: Date.now().toString(),
      title: `Slide ${slides.length + 1}`,
      content: "",
    };
    setSlides([...slides, newSlide]);
    setCurrentSlide(slides.length);
  };

  const deleteSlide = (index: number) => {
    if (slides.length === 1) {
      toast.error("Cannot delete the last slide");
      return;
    }
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    if (currentSlide >= newSlides.length) {
      setCurrentSlide(newSlides.length - 1);
    }
  };

  const updateSlide = (field: "title" | "content", value: string) => {
    const newSlides = [...slides];
    newSlides[currentSlide] = {
      ...newSlides[currentSlide],
      [field]: value,
    };
    setSlides(newSlides);
  };

  return {
    title,
    setTitle,
    slides,
    currentSlide,
    setCurrentSlide,
    saving,
    presentMode,
    setPresentMode,
    persistPresentation,
    addSlide,
    deleteSlide,
    updateSlide,
  };
}
