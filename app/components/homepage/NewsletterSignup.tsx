"use client";

import { useState } from "react";
import { useLocalization } from "../../context/LocalizationContext";

export default function NewsletterSignup() {
  const { newsletter } = useLocalization().homepage;
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!consent) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email,
          consent: true,
          consentDate: new Date().toISOString(),
        }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
        setConsent(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-12">
      <div className="max-w- mx-auto px-4">
        <div className="bg-[var(--zen-lavender)] text-center px-6 py-10 text-center">
          <h2 className="text- text-[var(--zen-heading)]">{newsletter.title}</h2>
          <p className="text-[#555] mt-2 text-center">{newsletter.description}</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row justify-center gap-2 max-w- mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              required
              className="px-4 py-2.5 w-full sm:w-80 border border-[#ccc] bg-white rounded focus:outline-none focus:border-[var(--zen-green)]"
            />
            <button type="submit" className="btn-zen" disabled={status === "loading"}>
              {status === "loading" ? "Processing..." : newsletter.buttonText}
            </button>
          </form>

          {/* GDPR CHECKBOX - ТОВА ЛИПСВАШЕ */}
          <div className="text-center mt-4 max-w- mx-auto text-left">
            <label className="flex items-start gap-2 text- text-[#555] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-"
              />
              <span text-center >
                I agree that my email address may be retained for the purpose of sending the newsletter, and I have read{" "}
                <a href="/privacy-policy/" target="_blank" className="underline text-[var(--zen-green-dark)]">
                  Privacy Policy
                </a>{" "}
                *
              </span>
            </label>
          </div>

          {status === "success" && <p className="mt-3 text-[var(--zen-green-dark)]">Thank you for subscribing!</p>}
          {status === "error" && <p className="mt-3 text-red-600">Please check the consent box and try again.</p>}
        </div>
      </div>
    </section>
  );
}
