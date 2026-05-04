"use client";

import { useState, useEffect, useRef } from "react";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { uploadImage, generateAICaption, ApiError, type PostFormat, type PostTone } from "@/lib/api";
import toast from "react-hot-toast";

export function useAIWriter(incomingPrompt: string | null) {
  const draft = useDraftAIPostStore();

  const [idea, setIdeaState] = useState(incomingPrompt ?? draft.idea);
  const [tone, setTone] = useState<PostTone>(draft.tone);
  const [format, setFormat] = useState<PostFormat>(draft.format);
  const [aiCaption, setAiCaption] = useState(incomingPrompt ? "" : draft.aiCaption);
  const [generating, setGenerating] = useState(false);
  const [contextImages, setContextImages] = useState<typeof draft.uploadedMedia>([]);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(null);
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
    setContextImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (fileInputRef.current) fileInputRef.current.value = "";
    const toUpload = files.slice(0, MAX_CONTEXT_IMAGES - contextImages.length);
    if (!toUpload.length) return;
    setImageUploading(true);
    try {
      const uploaded = await Promise.all(toUpload.map(f => uploadImage(f)));
      setContextImages(prev => [...prev, ...uploaded].slice(0, MAX_CONTEXT_IMAGES));
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "";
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
      const validImages = contextImages.filter(img => img.path);
      const research = validImages.length > 0
        ? `${idea.trim()}\n\nContext images:\n${validImages.map(img => img.path).join("\n")}`
        : idea.trim();
      const generated = await generateAICaption({ research, tone, format, isPicture: validImages.length > 0 });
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
  };

  return {
    idea, setIdea,
    tone, setTone,
    format, setFormat,
    aiCaption, setAiCaption,
    generating,
    contextImages,
    hoveredImageIndex, setHoveredImageIndex,
    imageUploading,
    fileInputRef,
    MAX_CONTEXT_IMAGES,
    removeContextImage,
    handleImageUpload,
    handleGenerate,
    clearAI,
  };
}
