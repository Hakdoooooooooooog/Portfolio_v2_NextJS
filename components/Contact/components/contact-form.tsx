"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type SubmitEvent,
} from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/portfolio/utils/validation/contact";
import {
  sendContactEmail,
  type ContactActionResult,
} from "@/portfolio/app/actions/contact";
import { useThemeStore } from "@/portfolio/utils/store/theme-store";
import { CloseIcon, SendIcon } from "@/portfolio/components/icons";

export default function ContactForm() {
  const theme = useThemeStore((s) => s.theme);
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const [turnstileActivated, setTurnstileActivated] = useState(false);
  const [result, setResult] = useState<ContactActionResult | null>(null);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const [isPending, startTransition] = useTransition();
  const shouldReduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      turnstileToken: "",
      honeypot: "",
    },
  });

  // Listen for custom event from TicketSupport "Request Walkthrough" CTA
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{
        subject?: string;
        message?: string;
      }>;
      if (customEvent.detail) {
        setTurnstileActivated(true);
        if (customEvent.detail.subject) {
          setValue("subject", customEvent.detail.subject, {
            shouldValidate: true,
          });
        }
        if (customEvent.detail.message) {
          setValue("message", customEvent.detail.message, {
            shouldValidate: true,
          });
        }
      }
    };

    window.addEventListener("portfolio:prefill-contact", handlePrefill);
    return () =>
      window.removeEventListener("portfolio:prefill-contact", handlePrefill);
  }, [setValue]);

  const handleFormSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTurnstileActivated(true);

    handleSubmit(
      (data: ContactFormValues) => {
        setResult(null);
        setStatusAnnouncement("Sending message...");

        startTransition(async () => {
          const res = await sendContactEmail(data);
          setResult(res);
          setStatusAnnouncement(res.message);

          if (res.success) {
            reset({
              name: "",
              email: "",
              subject: "",
              message: "",
              turnstileToken: "",
              honeypot: "",
            });
            turnstileRef.current?.reset();
          } else {
            setValue("turnstileToken", "", { shouldValidate: false });
            turnstileRef.current?.reset();
          }
        });
      },
      (invalidErrors) => {
        const errorCount = Object.keys(invalidErrors).length;
        setStatusAnnouncement(
          `Form has ${errorCount} validation ${errorCount === 1 ? "error" : "errors"}. Please review the highlighted fields.`,
        );
      },
    )(e);
  };

  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

  return (
    <form
      onSubmit={handleFormSubmit}
      onFocus={() => setTurnstileActivated(true)}
      noValidate
      aria-label="Send a message"
      className="min-w-0 rounded-[6px] border border-border-control bg-surface p-4 sm:p-6 md:p-8 flex flex-col gap-5"
    >
      {/* Invisible honeypot field */}
      <div
        aria-hidden="true"
        style={{ display: "none" }}
        className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
      >
        <label htmlFor="contact-hp">Company</label>
        <input
          id="contact-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      {/* Name & Email Fields */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-small font-mono text-foreground"
          >
            Your Name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Jane Doe"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
            className="w-full min-h-[44px] rounded-md border border-border-control bg-background px-3.5 py-2.5 text-body text-foreground placeholder:text-muted/85 transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="text-xs text-red-700 dark:text-red-300 font-mono mt-0.5"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-small font-mono text-foreground"
          >
            Email Address{" "}
            <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
            className="w-full min-h-[44px] rounded-md border border-border-control bg-background px-3.5 py-2.5 text-body text-foreground placeholder:text-muted/85 transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="text-xs text-red-700 dark:text-red-300 font-mono mt-0.5"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Subject Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-subject"
          className="text-small font-mono text-foreground"
        >
          Subject <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Role inquiry / TicketSupport walkthrough"
          aria-required="true"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          {...register("subject")}
          className="w-full min-h-[44px] rounded-md border border-border-control bg-background px-3.5 py-2.5 text-body text-foreground placeholder:text-muted/85 transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
        {errors.subject ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="text-xs text-red-700 dark:text-red-300 font-mono mt-0.5"
          >
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      {/* Message Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-small font-mono text-foreground"
        >
          Message <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about your team, the project, or what you'd like to discuss..."
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
          className="w-full rounded-md border border-border-control bg-background p-3.5 text-body text-foreground placeholder:text-muted/85 transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent resize-y"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="text-xs text-red-700 dark:text-red-300 font-mono mt-0.5"
          >
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {/* Cloudflare Turnstile Verification Gate (lazy-mounted on form interaction) */}
      <div className="flex flex-col gap-1.5 py-1">
        <div className="overflow-hidden rounded-md min-h-fit">
          {turnstileActivated ? (
            <Turnstile
              ref={turnstileRef}
              siteKey={turnstileSiteKey}
              options={{
                theme: theme === "dark" ? "dark" : "light",
                size: "flexible",
              }}
              onSuccess={(token) => {
                setValue("turnstileToken", token, { shouldValidate: true });
              }}
              onExpire={() => {
                setValue("turnstileToken", "", { shouldValidate: true });
              }}
              onError={() => {
                setValue("turnstileToken", "", { shouldValidate: true });
              }}
            />
          ) : null}
        </div>
        {errors.turnstileToken ? (
          <p
            id="contact-turnstile-error"
            role="alert"
            className="text-xs text-red-700 dark:text-red-300 font-mono"
          >
            {errors.turnstileToken.message}
          </p>
        ) : null}
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {statusAnnouncement}
      </div>

      {/* Submission Feedback Banner */}
      <AnimatePresence initial={false}>
        {result ? (
          <motion.div
            key="result-banner"
            role={result.success ? "status" : "alert"}
            aria-live="polite"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
            }
            animate={{ opacity: 1, height: "auto" }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className={`rounded-md p-4 text-small border overflow-hidden ${
              result.success
                ? "border-accent/50 bg-accent/10 text-foreground"
                : "border-red-600/50 dark:border-red-400/50 bg-red-500/10 text-red-700 dark:text-red-300"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-medium py-2">{result.message}</p>
              <button
                type="button"
                onClick={() => setResult(null)}
                aria-label="Dismiss notice"
                className="grid place-items-center size-11 shrink-0 rounded text-foreground hover:text-accent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-small font-medium text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <SendIcon
          className={`size-4 shrink-0 ${
            isPending ? "animate-pulse motion-reduce:animate-none" : ""
          }`}
        />
        <span>{isPending ? "Sending message..." : "Send Message"}</span>
      </button>
    </form>
  );
}
