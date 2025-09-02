import { useState } from "react";

import { uploadFileToS3 } from "./uploadFileToS3";

export const useFileUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = async (file: File, type: "AVATARS" | "POSTS") => {
    setIsUploading(true);
    setProgress(0);

    try {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const clearUrl = await uploadFileToS3(type, file);
      clearInterval(progressInterval);
      setProgress(100);

      return clearUrl;
    } catch (error) {
      console.log("Failed to upload file: ", error);
    } finally {
      setIsUploading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  const reset = () => {
    setProgress(0);
  };

  return {
    uploadFile,
    reset,
    isUploading,
    progress,
  };
};
