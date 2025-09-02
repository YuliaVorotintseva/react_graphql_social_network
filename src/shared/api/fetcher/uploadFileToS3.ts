import { REQUEST_URL } from "../../config/env";
import { getHeaders } from "./getHeaders";

const getSignedUrl = async (fileName: string, fileCategory: string) => {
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

export const uploadFileToS3 = async (category: string, file: File) => {
  const fileExtantion = file.name.split(".").pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const fileName = `${category}/${timestamp}_${randomStr}.${fileExtantion}`;

  try {
    const signedUrl = await getSignedUrl(fileName, category);

    if (!signedUrl) {
      return "";
    }

    await fetch(signedUrl, {
      method: "POST",
      mode: "no-cors",
      headers: getHeaders(),
      body: file,
    });

    return signedUrl.split("?")[0];
  } catch (error) {
    console.error("Error uploading file to S3:", error);
  }
};
