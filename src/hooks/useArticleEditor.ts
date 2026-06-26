import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type ArticleEditorState,
  fetchArticleForEdit,
  saveArticle,
  uploadArticleCoverImage,
} from "@/services/articlesApi";

const defaultArticle: ArticleEditorState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image_url: "",
  tags: [],
  is_published: false,
};

export function useArticleEditor() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [saving, setSaving] = useState(false);
  const [article, setArticle] = useState<ArticleEditorState>(defaultArticle);
  const [tagInput, setTagInput] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  const loadArticle = useCallback(async () => {
    if (!slug) return;

    try {
      const data = await fetchArticleForEdit(slug);
      setArticle(data);
      setImagePreview(data.cover_image_url || "");
    } catch (error) {
      console.error("Error loading article:", error);
      toast({ title: "Failed to load article", variant: "destructive" });
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      void loadArticle();
    }
  }, [slug, loadArticle]);

  const generateSlug = useCallback((title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }, []);

  const handleTitleChange = useCallback((title: string) => {
    setArticle((prev) => ({
      ...prev,
      title,
      slug: slug ? prev.slug : generateSlug(title),
    }));
  }, [slug, generateSlug]);

  const handleImageUpload = useCallback(async (file: File) => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      const publicUrl = await uploadArticleCoverImage(userId, file);
      setArticle((prev) => ({ ...prev, cover_image_url: publicUrl }));
      setImagePreview(publicUrl);
      toast({ title: "Image uploaded successfully" });
    } catch (error) {
      console.error("Error uploading image:", error);
      toast({ title: "Failed to upload image", variant: "destructive" });
    }
  }, []);

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleImageUpload(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [handleImageUpload]);

  const addTag = useCallback(() => {
    if (tagInput.trim() && !article.tags.includes(tagInput.trim())) {
      setArticle((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  }, [tagInput, article.tags]);

  const removeTag = useCallback((tagToRemove: string) => {
    setArticle((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  }, []);

  const handleSave = useCallback(async (publish: boolean = false) => {
    try {
      setSaving(true);
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await saveArticle(userId, slug, article, publish);

      toast({ title: publish ? "Article published" : "Article saved as draft" });
      navigate("/articles");
    } catch (error) {
      console.error("Error saving article:", error);
      toast({ title: "Failed to save article", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }, [article, navigate, slug]);

  const clearCoverImage = useCallback(() => {
    setImagePreview("");
    setArticle((prev) => ({ ...prev, cover_image_url: "" }));
  }, []);

  return {
    saving,
    article,
    setArticle,
    tagInput,
    setTagInput,
    imagePreview,
    handleTitleChange,
    handleImageChange,
    addTag,
    removeTag,
    handleSave,
    clearCoverImage,
  };
}
