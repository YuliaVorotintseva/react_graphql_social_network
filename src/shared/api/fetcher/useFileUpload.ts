import { useState } from "react";

import { getClearUrl } from "./getClearUrl";

export const useFileUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = async (file: File, type: "AVATARS" | "POSTS") => {
    setIsUploading(true);
    setProgress(0);

    try {
      const clearUrl = await getClearUrl(type, file, setProgress);
      return clearUrl;
    } catch (error: unknown) {
      console.log("Failed to upload file: ", error);
    } finally {
      setIsUploading(false);
    }
  };

  const reset = () => {
    setProgress(0);
    setIsUploading(false);
  };

  return {
    uploadFile,
    reset,
    isUploading,
    progress,
  };
};
