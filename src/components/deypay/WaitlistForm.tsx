"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, CircleCheck, Info, LoaderCircle, LockKeyhole } from "lucide-react";
import st from "./deypay.module.css";
import { apiWaitlistStore, validateEmail, type WaitlistEntry, type WaitlistStore } from "./waitlistStore";

type Notice = { tone: "error" | "info"; text: string } | null;

/** The DeyPay waitlist form. It depends only on the WaitlistStore interface. */
export default function WaitlistForm({ store = apiWaitlistStore }: { store?: WaitlistStore }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: hidden from people, filled by bots
  const [pending, setPending] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [saved, setSaved] = useState<WaitlistEntry | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const input = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const errorId = `${id}-error`;
  const noteId = `${id}-note`;

  // A visitor who joined from this device sees their confirmation on return.
  useEffect(() => {
    const entries = store.list();
    if (entries.length > 0) {
      setSaved(entries[0]);
      setShowForm(false);
    }
  }, [store]);

  useEffect(() => {
    if (justSaved) confirmation.current?.focus();
  }, [justSaved]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setNotice(null);
    const problem = validateEmail(email);
    if (problem) {
      setFieldError(problem);
      input.current?.focus();
      return;
    }

    setPending(true);
    const result = await store.register(email, website);
    setPending(false);

    switch (result.status) {
      case "saved":
        setFieldError(null);
        setSaved(result.entry);
        setJustSaved(true);
        setShowForm(false);
        setEmail("");
        break;
      case "duplicate":
        setFieldError(null);
        setNotice({ tone: "info", text: `${result.entry.email} is already on the DeyPay waitlist. You're all set.` });
        break;
      case "invalid":
        setFieldError(result.message);
        input.current?.focus();
        break;
      case "limited":
      case "unavailable":
        setNotice({ tone: "error", text: result.message });
        break;
    }
  };

  if (!showForm && saved) {
    return (
      <div role="status" className="rounded-[22px] bg-white p-6 text-left shadow-[0_1px_2px_rgba(20,15,25,0.05),0_24px_50px_-28px_rgba(33,12,45,0.35)] sm:p-7">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--dp-positive-soft) text-(--dp-positive)">
            <CircleCheck aria-hidden="true" className="size-5" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <h3 ref={confirmation} tabIndex={-1} className="text-[1.15rem] font-semibold tracking-[-0.01em] text-(--dp-ink) outline-none">
              {justSaved ? "You're on the list." : "You're already on the list."}
            </h3>
            <p className="mt-1 text-[0.95rem] leading-relaxed break-words text-(--dp-ink-500)">
              We&apos;ll let <span className="font-medium text-(--dp-ink)">{saved.email}</span> know when DeyPay opens.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm(true);
            setJustSaved(false);
            setNotice(null);
            window.setTimeout(() => input.current?.focus(), 0);
          }}
          className="mt-5 text-[14px] font-semibold text-(--dp-plum) underline-offset-4 hover:underline"
        >
          Add another email
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="text-left" aria-label="Join the DeyPay waitlist" aria-busy={pending}>
      <label htmlFor={`${id}-email`} className="mb-2 block text-[14px] font-medium text-(--dp-ink)">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          ref={input}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          placeholder="you@example.com"
          value={email}
          disabled={pending}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldError) setFieldError(null);
          }}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={`${fieldError ? errorId : ""} ${noteId}`.trim()}
          className={`h-[54px] min-w-0 flex-1 rounded-full border bg-white px-5 text-[16px] text-(--dp-ink) transition-[border-color,box-shadow] outline-none placeholder:text-(--dp-ink-400) hover:border-(--dp-ink-300) focus:border-(--dp-plum) focus:shadow-[0_0_0_4px_var(--dp-plum-100)] disabled:opacity-70 ${
            fieldError ? "border-[#b1213a]" : "border-(--dp-line-strong)"
          }`}
        />
        {/* Honeypot. Hidden from people and assistive technology; bots that fill it are ignored by the server. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
        </div>
        <button
          type="submit"
          disabled={pending}
          className={`${st.btn} inline-flex h-[54px] shrink-0 items-center justify-center gap-2 rounded-full bg-(--dp-plum) px-7 text-[15px] font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-14px_rgba(91,26,123,0.8)] hover:bg-(--dp-plum-700) disabled:cursor-wait disabled:opacity-80`}
        >
          {pending ? (
            <>
              Joining
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            </>
          ) : (
            <>
              Join the waitlist
              <ArrowRight aria-hidden="true" className="size-4" />
            </>
          )}
        </button>
      </div>

      {fieldError && (
        <p id={errorId} className="mt-3 flex items-center gap-2 pl-1 text-[14px] text-[#b1213a]">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {fieldError}
        </p>
      )}

      <div aria-live="polite">
        {notice && (
          <p
            className={`mt-3 flex gap-2.5 rounded-[14px] p-4 text-[14px] leading-relaxed ${
              notice.tone === "error" ? "bg-[#fbe5e9] text-[#8a1a2d]" : "bg-(--dp-plum-50) text-(--dp-ink-700)"
            }`}
          >
            {notice.tone === "error" ? (
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            ) : (
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--dp-plum)" />
            )}
            {notice.text}
          </p>
        )}
      </div>

      <p id={noteId} className="mt-4 flex gap-2 pl-1 text-[13px] leading-relaxed text-(--dp-ink-500)">
        <LockKeyhole aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.9} />
        We&apos;ll only use your email to tell you about DeyPay.
      </p>
    </form>
  );
}
