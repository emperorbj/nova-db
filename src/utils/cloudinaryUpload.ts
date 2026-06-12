import cloudinary from "../configs/cloudinary.ts";

export const uploadToCloudinary =
  (
    buffer: Buffer,
    folder: string,
    resourceType:
      | "image"
      | "video" = "image"
  ) => {
    return new Promise(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder,
              resource_type:
                resourceType
            },
            (
              error,
              result
            ) => {
              if (error)
                return reject(
                  error
                );

              resolve(result);
            }
          )
          .end(buffer);
      }
    );
  };