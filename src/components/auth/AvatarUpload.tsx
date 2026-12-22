"use client";

import { useEffect, useState } from "react";
import { Camera, Check, Loader2, User } from "lucide-react";
import { uploadImageToImgbb } from "@/lib/upload/imgbb";

interface AvatarUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export function AvatarUpload({ value, onChange }: AvatarUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setError("");
    setUploading(true);

    try {
      const hostedUrl = await uploadImageToImgbb(file);
      onChange(hostedUrl);
      setPreviewUrl(hostedUrl);
    } catch (err) {
      onChange("");
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const displaySrc = value || previewUrl;

  return (
    <div className="flex items-center gap-4 rounded-lg border border-line bg-surface p-3">
      <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-paper">
        {displaySrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={displaySrc}
            alt="Profile preview"
            className="size-full object-cover"
          />
        ) : (
          <User className="size-6 text-ink-muted" aria-hidden="true" />
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/45">
            <Loader2 className="size-4 animate-spin text-paper" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <label
            htmlFor="reg-avatar"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-paper px-3 text-xs font-medium text-ink transition-colors hover:bg-surface"
          >
            <Camera className="size-3.5" aria-hidden="true" />
            {value ? "Change Photo" : "Upload Photo"}
            <input
              id="reg-avatar"
              type="file"
              accept="image/*"
              disabled={uploading}
              className="sr-only"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
          </label>

          {value && !uploading && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
              <Check className="size-3.5" aria-hidden="true" />
              Ready
            </span>
          )}
        </div>

        <p className="truncate text-[11px] text-ink-muted">
          {error ? (
            <span className="text-thread">{error}</span>
          ) : value ? (
            "Hosted on ImgBB · link saved for profile"
          ) : (
            "PNG, JPG up to 5 MB · hosted on ImgBB"
          )}
        </p>
      </div>

      <input type="hidden" name="avatarUrl" value={value} />
    </div>
  );
}
