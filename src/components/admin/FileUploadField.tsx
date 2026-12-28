"use client";

import { useRef, useState, useTransition } from "react";
import { getDirectUploadCredentials } from "@/lib/actions/uploads";
import { resolveMediaUrl } from "@/lib/media";

export default function FileUploadField({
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

    if (file.type !== "application/pdf") {
      setError("الملف المختار ليس بصيغة PDF");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    startTransition(async () => {
      try {
        const { token, uploadUrl } = await getDirectUploadCredentials();

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(uploadUrl, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
        const body = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(body?.error ?? "فشل رفع الملف");
        } else if (body.url) {
          setUrl(body.url);
        }
      } catch {
        setError("تعذر الاتصال بالخادم. تأكد من أن الخادم يعمل وحاول مرة أخرى.");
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
          placeholder="https://... أو ارفع ملف PDF"
          className={inputClass}
        />
        <button
          type="button"
          disabled={isPending}
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 rounded-lg border border-border px-4 py-2.5 text-sm hover:border-accent hover:text-accent disabled:opacity-60"
        >
          {isPending ? "جارٍ الرفع..." : "رفع PDF"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      {url && (
        <a
          href={resolveMediaUrl(url)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-xs text-accent underline underline-offset-2"
        >
          عرض الملف المرفوع
        </a>
      )}

      <input type="hidden" name={name} value={url} />
    </div>
  );
}
