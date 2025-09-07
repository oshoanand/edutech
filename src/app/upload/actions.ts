
"use server";

import { Writable } from "stream";

export async function uploadPhotos(formData: FormData) {
  const files = formData.getAll("photos") as File[];

  if (!files || files.length === 0) {
    throw new Error("No files uploaded.");
  }
  
  try {
    for (const file of files) {
      // Here you would typically upload the file to a storage service
      // like Firebase Storage, AWS S3, etc.
      // For this example, we'll just log the file details.
      console.log(`Processing file: ${file.name}`);
      console.log(`File size: ${file.size} bytes`);
      console.log(`File type: ${file.type}`);
      
      // Simulating an upload delay
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return { success: true, message: `${files.length} photos uploaded successfully.` };
  } catch (error) {
    console.error("Error during file upload:", error);
    throw new Error("Failed to upload photos.");
  }
}
