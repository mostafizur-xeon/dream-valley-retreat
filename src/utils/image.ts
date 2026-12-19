export const getR2Key = (url: string) =>
  new URL(url).pathname.replace(/^\//, "");

export const stripQuery = (url: string) => url.split("?")[0];

export async function toWebp(file: File): Promise<Blob> {
  if (file.type === "image/webp") return file;

  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Could not process the image.");
  }

  context.drawImage(bitmap, 0, 0);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(blob)
          : reject(new Error("Could not convert the image to WebP.")),
      "image/webp",
      0.9,
    );
  });
}
