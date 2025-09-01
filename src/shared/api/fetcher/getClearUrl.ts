import { REQUEST_URL } from "../../config/env";
import { getHeaders } from "./getHeaders";

const getSignedUrl = async (fileName: string, fileCategory: string) => {
  try {
    const response = await fetch(`${REQUEST_URL}api/v1/aws/signed-url`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ fileName, fileCategory }),
    }).then((response) => response.json());
    return response.data;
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
    console.error("Error uploading file to S3:", error);
  }
};

export const getClearUrl = async (
  file: File,
  category: "AVATARS" | "POSTS",
) => {
  const fileName = file.name.split(".").pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const resultName = `${category}/${timestamp}_${randomStr}.${fileName}`;

  const { signedUrl, fileUrl } = await getSignedUrl(resultName, file.type);
  await uploadFileToS3(signedUrl, file);

  return fileUrl.split("?")[0];
};
