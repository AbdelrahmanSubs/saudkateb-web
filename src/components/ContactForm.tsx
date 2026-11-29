"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // معالج إرسال وهمي — لا يوجد ربط بخادم حالياً.
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <div className="rounded-2xl border border-border bg-surface p-10 text-center">
        <p className="font-serif-heading text-2xl">شكراً لتواصلك معنا</p>
        <p className="mt-2 text-muted">
          هذا نموذج تجريبي — رسالتك لم تُرسل فعلياً، لكن هكذا سيكون الشعور
          تماماً عندما يتم ربطه لاحقاً.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-foreground px-6 py-2 text-sm hover:border-accent hover:text-accent"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-muted">
            الاسم
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="اسمك الكامل"
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-muted">
            البريد الإلكتروني
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="example@email.com"
            dir="ltr"
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm text-muted">
          الموضوع
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="ما هو موضوع رسالتك؟"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-muted">
          الرسالة
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="اكتب رسالتك هنا..."
          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-accent px-8 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
      >
        إرسال الرسالة
      </button>
    </form>
  );
}
