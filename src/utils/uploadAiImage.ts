import { v2 as cloudinary } from "cloudinary";

export const uploadAiImage =
  async (
    imageBuffer: Buffer
  ) => {
    return new Promise(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder:
                "nova-lms/ai-images"
            },
            (
              error,
              result
            ) => {
              if (error) {
                return reject(
                  error
                );
              }

              resolve(result);
            }
          )
          .end(imageBuffer);
      }
    );
  };