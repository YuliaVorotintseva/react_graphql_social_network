import { REQUEST_URL } from "../../config/env";
import { getHeaders } from "./getHeaders";

const getSignedUrl = async (
  fileName: string,
  fileCategory: "AVATARS" | "POSTS",
) => {
  try {
    const response = await fetch(
      `${REQUEST_URL}v1/aws/signed-url?fileName=${fileName}&fileCategory=${fileCategory}`,
      {
        method: "GET",
        headers: getHeaders(),
      },
    ).then((response) => response.text());
    return response;
  } catch (error) {
    console.error("Error getting signed URL:", error);
  }
};

const uploadFileToS3 = async (signedUrl: string, file: File) => {
  try {
    await fetch(signedUrl, {
      method: "PUT",
      headers: getHeaders(),
      body: file,
    });
  } catch (error) {
    console.error("Failed uploading file to S3:", error);
  }
};

export const getClearUrl = async (
  category: "AVATARS" | "POSTS",
  file: File,
) => {
  const fileExtantion = file.name.split(".").pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const fileName = `${category}/${timestamp}_${randomStr}.${fileExtantion}`;

  try {
    const signedUrl = await getSignedUrl(fileName, category);

    if (!signedUrl) {
      throw new Error("Failed to get signed url");
    }

    await uploadFileToS3(signedUrl, file);
    return signedUrl.split("?")[0];
  } catch (error) {
    console.error("Error uploading file to S3:", error);
  }
};
