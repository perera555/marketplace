import "server-only";
import { GetObjectCommand, HeadObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/**
 * Private package storage on Cloudflare R2 (S3-compatible).
 * The bucket must NOT have public access enabled. Links expire after 5 minutes.
 */
const DOWNLOAD_LINK_SECONDS = 300;

function config() {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) return null;
  return { accountId, accessKeyId, secretAccessKey, bucket };
}

export function isStorageConfigured() {
  return config() !== null;
}

function client(c: NonNullable<ReturnType<typeof config>>) {
  return new S3Client({
    region: "auto",
    endpoint: `https://${c.accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: c.accessKeyId, secretAccessKey: c.secretAccessKey },
  });
}

export async function objectExists(key: string): Promise<boolean> {
  const c = config();
  if (!c) return false;
  try {
    await client(c).send(new HeadObjectCommand({ Bucket: c.bucket, Key: key }));
    return true;
  } catch {
    return false;
  }
}

export async function signedDownloadUrl(key: string, fileName: string): Promise<string> {
  const c = config();
  if (!c) throw new Error("Storage is not configured");
  const safeName = fileName.replace(/[^\w.\-]/g, "_");
  return getSignedUrl(
    client(c),
    new GetObjectCommand({
      Bucket: c.bucket,
      Key: key,
      ResponseContentDisposition: `attachment; filename="${safeName}"`,
    }),
    { expiresIn: DOWNLOAD_LINK_SECONDS },
  );
}
