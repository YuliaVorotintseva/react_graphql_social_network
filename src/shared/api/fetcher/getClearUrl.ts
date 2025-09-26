import axios from "axios";

import { REQUEST_URL } from "../../config/env";
import { getHeaders } from "./getHeaders";

const getSignedUrl = async (
  fileName: string,
  fileCategory: "AVATARS" | "POSTS",
) => {
  try {
    const response = await axios.get(
      `${REQUEST_URL}v1/aws/signed-url?fileName=${fileName}&fileCategory=${fileCategory}`,
      {
        headers: getHeaders(),
      },
    );
    return response.data;
  } catch (error: unknown) {
    console.error("Error getting signed URL: ", error);
  }
};

const uploadFileToS3 = async (
  signedUrl: string,
  file: File,
  onProgress: (progress: number) => void,
) => {
  try {
    await axios.put(signedUrl, file, {
      headers: getHeaders(file.type),
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          onProgress(percentCompleted);
        }
      },
    });
  } catch (error: unknown) {
    console.error("Failed uploading file to S3: ", error);
  }
};

export const getClearUrl = async (
  category: "AVATARS" | "POSTS",
  file: File,
  onProgress: (progress: number) => void,
) => {
  const fileExtention = file.name.split(".").pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const fileName = `${category}/${timestamp}_${randomStr}.${fileExtention}`;

  try {
    const signedUrl = await getSignedUrl(fileName, category);

    if (!signedUrl) {
      throw new Error("Failed to get signed url");
    }

    await uploadFileToS3(signedUrl, file, onProgress);
    return signedUrl.split("?")[0];
  } catch (error: unknown) {
    console.error("Error uploading file to S3: ", error);
  }
};
