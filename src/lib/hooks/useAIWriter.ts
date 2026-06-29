"use client";

import { useState, useEffect, useRef } from "react";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import {
  ApiError,
  type PostFormat,
  type PostTone,
} from "@/lib/api";
import { generateAICaptionAction, uploadAIContextImageAction } from "@/actions/aiPost";
import toast from "react-hot-toast";

export function useAIWriter() {
  const draft = useDraftAIPostStore();

  const [idea, setIdeaState] = useState(draft.idea);
  const [tone, setTone] = useState<PostTone>(draft.tone);
  const [format, setFormat] = useState<PostFormat>(draft.format);
  const [aiCaption, setAiCaption] = useState(draft.aiCaption);
  const [generating, setGenerating] = useState(false);
  const [contextImages, setContextImages] = useState<
    typeof draft.uploadedMedia
  >([]);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(
    null,
  );
  const [imageUploading, setImageUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_CONTEXT_IMAGES = 3;

  useEffect(() => {
    const transferred = useMediaTransferStore.getState().consumePendingMedia();
    if (transferred.length > 0) setContextImages(transferred);
  }, []);

  // Sync all AI-specific fields to draft store in one effect
  useEffect(() => {
    draft.setIdea(idea);
    draft.setTone(tone);
    draft.setFormat(format);
    draft.setAiCaption(aiCaption);
  }, [idea, tone, format, aiCaption]);

  // Clear generated caption when the user starts typing a new idea
  const setIdea = (value: string) => {
    if (aiCaption) setAiCaption("");
    setIdeaState(value);
  };

  const removeContextImage = (index: number) => {
    setContextImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (fileInputRef.current) fileInputRef.current.value = "";
    const oversized = files.find((f) => f.size > 5 * 1024 * 1024);
    if (oversized) {
      toast.error("Maximum image size is 5 MB.");
      return;
    }
    const toUpload = files.slice(0, MAX_CONTEXT_IMAGES - contextImages.length);
    if (!toUpload.length) return;
    setImageUploading(true);
    try {
      const uploaded = await Promise.all(
        toUpload.map(async (f) => {
          const fd = new FormData();
          fd.append("file", f);
          const res = await uploadAIContextImageAction(fd);
          return { id: res.id, path: res.path, alt: "", thumbnail: "", thumbnailTimestamp: 0 };
        }),
      );
      setContextImages((prev) =>
        [...prev, ...uploaded].slice(0, MAX_CONTEXT_IMAGES),
      );
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : (err instanceof Error ? err.message : "");
      toast.error(msg || "Failed to upload image. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };

  const handleGenerate = async () => {
    if (idea.trim().length < 10) {
      toast.error("Please describe your idea in at least 10 characters");
      return;
    }
    setGenerating(true);
    setAiCaption("");
    try {
      const validImages = contextImages.filter((img) => img.path);
      const generated = await generateAICaptionAction({
        research: idea.trim(),
        tone,
        format,
        isPicture: validImages.length > 0,
        images: validImages.map((img) => img.path),
      });
      setAiCaption(generated);
      toast.success("Caption generated!");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "";
      toast.error(msg || "Generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const clearAI = () => {
    setAiCaption("");
    setIdeaState("");
    setContextImages([]);
  };

  return {
    idea,
    setIdea,
    tone,
    setTone,
    format,
    setFormat,
    aiCaption,
    setAiCaption,
    generating,
    contextImages,
    hoveredImageIndex,
    setHoveredImageIndex,
    imageUploading,
    fileInputRef,
    MAX_CONTEXT_IMAGES,
    removeContextImage,
    handleImageUpload,
    handleGenerate,
    clearAI,
  };
}
