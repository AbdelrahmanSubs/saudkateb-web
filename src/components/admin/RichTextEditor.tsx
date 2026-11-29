"use client";

import { useEffect, useRef } from "react";

type Button = {
  label: string;
  command: string;
  value?: string;
};

const BUTTONS: Button[] = [
  { label: "عنوان", command: "formatBlock", value: "h2" },
  { label: "عنوان فرعي", command: "formatBlock", value: "h3" },
  { label: "فقرة", command: "formatBlock", value: "p" },
  { label: "غامق", command: "bold" },
  { label: "مائل", command: "italic" },
  { label: "تسطير", command: "underline" },
  { label: "قائمة نقطية", command: "insertUnorderedList" },
  { label: "قائمة رقمية", command: "insertOrderedList" },
  { label: "اقتباس", command: "formatBlock", value: "blockquote" },
];

export default function RichTextEditor({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = defaultValue ?? "";
    }
    // Only run once on mount — defaultValue is uncontrolled by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sync() {
    if (hiddenRef.current && editorRef.current) {
      hiddenRef.current.value = editorRef.current.innerHTML;
    }
  }

  function exec(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    sync();
  }

  function insertLink() {
    const url = window.prompt("أدخل رابط الارتباط:");
    if (url) exec("createLink", url);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="flex flex-wrap gap-1 border-b border-border bg-surface p-2">
        {BUTTONS.map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={() => exec(b.command, b.value)}
            className="rounded px-2.5 py-1 text-xs hover:bg-background"
          >
            {b.label}
          </button>
        ))}
        <button
          type="button"
          onClick={insertLink}
          className="rounded px-2.5 py-1 text-xs hover:bg-background"
        >
          رابط
        </button>
        <button
          type="button"
          onClick={() => exec("unlink")}
          className="rounded px-2.5 py-1 text-xs hover:bg-background"
        >
          إزالة الرابط
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        dir="rtl"
        onInput={sync}
        onBlur={sync}
        suppressContentEditableWarning
        className="min-h-[320px] max-w-none bg-background p-4 text-base leading-loose text-foreground outline-none [&_blockquote]:border-r-4 [&_blockquote]:border-accent [&_blockquote]:pr-4 [&_blockquote]:text-muted [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pr-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pr-6"
      />

      <input ref={hiddenRef} type="hidden" name={name} defaultValue={defaultValue} />
    </div>
  );
}
