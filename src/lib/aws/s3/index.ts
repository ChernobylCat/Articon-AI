import { S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } from "@/constant";
import AWS from "aws-sdk";

const s3 = new AWS.S3({
  credentials: {
    accessKeyId: S3_ACCESS_KEY_ID!,
    secretAccessKey: S3_SECRET_ACCESS_KEY!,
  },
  region: "ap-southeast-2",
});

export const s3PutObjectImage = async (
  bucketName: string,
  imageBase64: string,
  key: string
) => {
  return await s3
    .putObject({
      Bucket: bucketName,
      Body: Buffer.from(imageBase64, "base64"),
      Key: key,
      ContentEncoding: "base64",
      ContentType: "image/png",
    })
    .promise();
};
