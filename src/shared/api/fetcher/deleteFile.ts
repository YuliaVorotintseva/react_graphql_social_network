import { REQUEST_URL } from "../../config/env";
import { getHeaders } from "./getHeaders";

export const deleteFile = async (
  fileCategory: "AVATARS" | "POSTS",
  fileUrl: string,
) => {
  try {
    await fetch(`${REQUEST_URL}/api/v1/aws/delete-s3-file`, {
      method: "DELETE",
      headers: getHeaders(),
      body: JSON.stringify({ fileCategory, fileKey: fileUrl }),
    });
  } catch (error) {
    console.error("Error deleting file:", error);
  }
};
