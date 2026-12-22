const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

interface ImgbbResponse {
  success: boolean;
  data?: {
    url?: string;
    display_url?: string;
  };
  error?: {
    message?: string;
  };
}

export async function uploadImageToImgbb(file: File): Promise<string> {
  const apiKey =
    process.env.NEXT_PUBLIC_IMGBB_API ??
    process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_IMGBB_API is not set in .env.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image must be smaller than 5 MB.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(
    `${IMGBB_UPLOAD_URL}?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      body: formData,
    }
  );

  const payload = (await response.json()) as ImgbbResponse;
  const imageUrl = payload.data?.display_url ?? payload.data?.url;

  if (!response.ok || !payload.success || !imageUrl) {
    throw new Error(payload.error?.message ?? "Image upload failed.");
  }

  return imageUrl;
}
