"use server";

import { env } from "~/env";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { inngest } from "~/inngest/client"; 
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function processVideo(uploadedFileId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const uploadedFile = await db.uploadedFile.findUniqueOrThrow({
    where: { id: uploadedFileId },
    select: { userId: true },
  });

  // ✅ CORRECT ARCHITECTURE: Broadcast background event to Inngest queue
  await inngest.send({
    name: "process-video-events",
    data: {
      uploadedFileId: uploadedFileId,
      userId: uploadedFile.userId,
    },
  });
}

export async function getClipPlayUrl(
  clipId: string,
): Promise<{ succes: boolean; url?: string; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { succes: false, error: "Unauthorized" };
  }

  try {
    const clip = await db.clip.findUniqueOrThrow({
      where: {
        id: clipId,
        userId: session.user.id,
      },
    });

    // 🛠️ HARDCODED REGION TO US-EAST-1 TO BYPASS THE NEXT.JS BUILD CACHE TRAP
    const s3Client = new S3Client({
      region: "us-east-1", 
      credentials: {
        accessKeyId: env.AWS_ACCESS_KEY_ID,
        secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
      },
    });

    const command = new GetObjectCommand({
      Bucket: env.S3_BUCKET_NAME,
      Key: clip.s3Key,
    });

    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 3600,
    });

    return { succes: true, url: signedUrl };
  } catch (error) {
    console.error("🚨 Error generating play URL:", error);
    return { succes: false, error: "Failed to generate play URL." };
  }
}