"use client";

import { useRef, useState, useTransition } from "react";
import { uploadImage } from "@/lib/actions/uploads";
import { resolveMediaUrl } from "@/lib/media";

export default function ImageUploadField({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadImage(formData);
      if (result.error) {
        setError(result.error);
      } else if (result.url) {
        setUrl(result.url);
      }
      if (fileInputRef.current) fileInputRef.current.value = "";
    });
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent";

  return (
    <div>
      <label className="mb-1.5 block text-sm text-muted">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          dir="ltr"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://... أو ارفع صورة"
          className={inputClass}
        />
        <button
          type="button"
          disabled={isPending}
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 rounded-lg border border-border px-4 py-2.5 text-sm hover:border-accent hover:text-accent disabled:opacity-60"
        >
          {isPending ? "جارٍ الرفع..." : "رفع صورة"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolveMediaUrl(url)}
          alt=""
          className="mt-3 h-32 w-auto rounded-lg border border-border object-cover"
        />
      )}

      <input type="hidden" name={name} value={url} />
    </div>
  );
}
