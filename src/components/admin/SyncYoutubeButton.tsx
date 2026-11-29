"use client";

import { useState, useTransition } from "react";
import { syncVideosFromYoutube } from "@/lib/actions/videos";

export default function SyncYoutubeButton() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function handleClick() {
    setMessage(null);
    startTransition(async () => {
      const result = await syncVideosFromYoutube();
      setMessage(result.message);
    });
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <button
        onClick={handleClick}
        disabled={isPending}
        className="rounded-full bg-accent px-5 py-2 text-sm text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {isPending ? "جارٍ المزامنة..." : "مزامنة من يوتيوب"}
      </button>
      {message && <p className="text-xs text-muted">{message}</p>}
    </div>
  );
}
