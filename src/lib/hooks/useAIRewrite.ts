import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { rewriteCaption } from "@/services/aiPost";

export const useAIRewrite = (caption: string) => {
  const captionRef = useRef(caption);
  captionRef.current = caption;

  const [isRewriting, setIsRewriting] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const handleRewrite = async () => {
    const caption = captionRef.current;
    if (!caption.trim()) {
      toast.error("Write a caption first before rewriting.");
      return;
    }
    try {
      setIsRewriting(true);
      setSuggestion(null);
      const result = await rewriteCaption(caption.trim());
      setSuggestion(result);
    } catch {
      toast.error("Failed to rewrite caption. Please try again.");
    } finally {
      setIsRewriting(false);
    }
  };

  const clearSuggestion = () => setSuggestion(null);

  return { isRewriting, suggestion, handleRewrite, clearSuggestion };
}
