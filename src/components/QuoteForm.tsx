"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { projectTypes, site } from "@/lib/site";
import { ArrowIcon } from "./Icons";

export function QuoteForm({ town, dark = false }: { town?: string; dark?: boolean }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  const field = dark
    ? "w-full rounded-[3px] border border-white/20 bg-white/[0.06] px-4 py-3 text-base text-paper placeholder:text-[#8d929a] focus:border-gold focus:outline-none [&>option]:text-ink"
    : "w-full rounded-[3px] border border-[#c9ccd0] bg-white px-4 py-3 text-base text-ink placeholder:text-[#767b82] focus:border-ink focus:outline-none";
  const label = `mb-1.5 block text-sm font-semibold ${dark ? "text-[#cfd2d6]" : "text-ink"}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error();
      router.push("/thank-you");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Request a free estimate">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={label}>Name</label>
          <input id="q-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="q-phone" className={label}>Phone</label>
          <input id="q-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-address" className={label}>Address or ZIP</label>
          <input
            id="q-address"
            name="address"
            required
            autoComplete="street-address"
            defaultValue={town ? `${town}, PA` : undefined}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="q-type" className={label}>Project</label>
          <select id="q-type" name="projectType" required defaultValue="" className={field}>
            <option value="" disabled>Choose one</option>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="q-details" className={label}>
          Anything we should know? <span className="font-normal opacity-70">(optional)</span>
        </label>
        <textarea
          id="q-details"
          name="details"
          rows={2}
          placeholder="Rough size, what the old wall is doing, timing…"
          className={field}
        />
      </div>
      {/* Honeypot: hidden from people, filled in by bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="q-company">Company</label>
        <input id="q-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-1 inline-flex min-h-14 items-center justify-center gap-2 rounded-[3px] bg-gold px-6 text-lg font-bold text-ink transition hover:bg-gold-dark disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Request my free estimate"}
        <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
      </button>

      {status === "error" && (
        <p role="alert" className={`text-sm font-semibold ${dark ? "text-[#ff9b8f]" : "text-[#b42318]"}`}>
          That didn&apos;t send. Please call or text{" "}
          <a href={site.phoneHref} className="underline">{site.phone}</a>.
        </p>
      )}
    </form>
  );
}
