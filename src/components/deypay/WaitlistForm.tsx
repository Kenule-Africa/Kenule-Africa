"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, CircleCheck, HardDrive, Info } from "lucide-react";
import st from "./deypay.module.css";
import { localWaitlistStore, validateEmail, type WaitlistEntry, type WaitlistStore } from "./waitlistStore";

type Notice =
  | { tone: "error"; text: string }
  | { tone: "info"; text: string }
  | null;

/**
 * The waitlist form. It depends only on the WaitlistStore interface, so a future
 * server-backed store can replace `localWaitlistStore` without changing this UI.
 */
export default function WaitlistForm({ store = localWaitlistStore }: { store?: WaitlistStore }) {
  const [email, setEmail] = useState("");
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

  // Restore a registration saved on this device in an earlier visit.
  useEffect(() => {
    const entries = store.list();
    if (entries && entries.length > 0) {
      setSaved(entries[0]);
      setShowForm(false);
    }
  }, [store]);

  useEffect(() => {
    if (justSaved) confirmation.current?.focus();
  }, [justSaved]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    const problem = validateEmail(email);
    if (problem) {
      setFieldError(problem);
      input.current?.focus();
      return;
    }
    const result = store.register(email);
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
        setNotice({ tone: "info", text: `${result.entry.email} is already on the waitlist on this device. You're all set.` });
        break;
      case "invalid":
        setFieldError(result.message);
        input.current?.focus();
        break;
      case "unavailable":
        setNotice({
          tone: "error",
          text: "We couldn't save your email on this device. Your browser may be blocking storage, for example in private browsing. Try again in a regular window.",
        });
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
              <span className="font-medium text-(--dp-ink)">{saved.email}</span> is saved on this device.
            </p>
          </div>
        </div>
        <p className="mt-5 flex gap-2.5 rounded-[14px] bg-(--dp-paper) p-4 text-[0.88rem] leading-relaxed text-(--dp-ink-600)">
          <HardDrive aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--dp-ink-500)" strokeWidth={1.9} />
          For now your registration is stored only in this browser. It hasn&apos;t been sent to Kenule Africa, and no
          confirmation email is sent.
        </p>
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
    <form noValidate onSubmit={submit} className="text-left" aria-label="Join the DeyPay waitlist">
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
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldError) setFieldError(null);
          }}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={`${fieldError ? errorId : ""} ${noteId}`.trim()}
          className={`h-[54px] min-w-0 flex-1 rounded-full border bg-white px-5 text-[16px] text-(--dp-ink) transition-[border-color,box-shadow] outline-none placeholder:text-(--dp-ink-400) hover:border-(--dp-ink-300) focus:border-(--dp-plum) focus:shadow-[0_0_0_4px_var(--dp-plum-100)] ${
            fieldError ? "border-[#b1213a]" : "border-(--dp-line-strong)"
          }`}
        />
        <button
          type="submit"
          className={`${st.btn} inline-flex h-[54px] shrink-0 items-center justify-center gap-2 rounded-full bg-(--dp-plum) px-7 text-[15px] font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-14px_rgba(91,26,123,0.8)] hover:bg-(--dp-plum-700)`}
        >
          Join the waitlist
          <ArrowRight aria-hidden="true" className="size-4" />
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
        <HardDrive aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.9} />
        Saved only on this device for now. Your email isn&apos;t sent to Kenule Africa yet, and you won&apos;t receive
        an email from this form.
      </p>
    </form>
  );
}
