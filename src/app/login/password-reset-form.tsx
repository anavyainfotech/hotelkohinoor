"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { toast } from "sonner";

type Props = {
  initialEmail: string;
  fieldClass: string;
  iconClass: string;
  onBack: () => void;
  onComplete: (email: string) => void;
};

export default function PasswordResetForm({ initialEmail, fieldClass, iconClass, onBack, onComplete }: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [challenge, setChallenge] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendAt, setResendAt] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!resendAt) return;
    const timer = window.setTimeout(() => setResendAt(0), Math.max(0, resendAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [resendAt]);

  async function submit(action: "send" | "verify" | "reset") {
    if (action === "reset") {
      if (password !== confirmation) {
        toast.error("The passwords do not match.");
        return;
      }
      if (new TextEncoder().encode(password).length > 72) {
        toast.error("Your password is too long.");
        return;
      }
    }

    const payload = action === "send" ? { action, email, challenge: challenge || undefined }
      : action === "verify" ? { action, email, challenge, code }
      : { action, email, challenge, token, password };
    setErrorMessage("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 409 || response.status === 410) {
          setChallenge("");
          setCode("");
          setToken("");
          setPassword("");
          setConfirmation("");
        }
        throw new Error(result.error || "Could not reset your password.");
      }

      if (action === "send") {
        setChallenge(result.challenge);
        setCode("");
        setResendAt(Date.now() + 60_000);
      } else if (action === "verify") {
        setToken(result.token);
        setCode("");
      } else {
        toast.success("Password updated. Sign in with your new password.");
        onComplete(email.trim().toLowerCase());
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit(token ? "reset" : challenge ? "verify" : "send");
  }

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {token ? "Set a new password" : challenge ? "Verify your email" : "Reset your password"}
      </h1>
      {!challenge && <p className="mt-2 text-sm text-stone-600">Enter the email address linked to your guest account.</p>}
      <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-sm lg:mt-7 lg:space-y-4" aria-busy={loading}>
        <fieldset disabled={loading} className="space-y-3 lg:space-y-4">
          {!challenge && (
            <div className="space-y-1.5">
              <label htmlFor="reset-email" className="block font-medium">Email address</label>
              <div className="relative">
                <Mail className={iconClass} size={16} aria-hidden="true" />
                <input id="reset-email" type="email" autoComplete="email" required maxLength={254}
                  value={email} onChange={(event) => { setEmail(event.target.value); setErrorMessage(""); }}
                  className={fieldClass + " pr-4"} placeholder="you@example.com" />
              </div>
            </div>
          )}
          {challenge && !token && (
            <div className="space-y-2">
              <label htmlFor="reset-code" className="block font-medium">Email verification code</label>
              <input key={challenge} id="reset-code" autoFocus autoComplete="one-time-code" inputMode="numeric"
                pattern="[0-9]{6}" maxLength={6} required value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
                aria-describedby="reset-code-hint"
                className="h-12 w-full rounded-lg border border-stone-300 bg-white px-4 text-base tracking-widest focus:outline-none focus:ring-1 focus:ring-stone-800" />
              <p id="reset-code-hint" className="break-words text-xs text-stone-600">
                Check your inbox or spam for the 6-digit code sent to {email}. Use the latest code within 10 minutes.
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <button type="button" disabled={Boolean(resendAt)} onClick={() => void submit("send")}
                  className="cursor-pointer underline underline-offset-4 disabled:cursor-default disabled:opacity-60">
                  {resendAt ? "Resend available in 1 minute" : "Resend code"}
                </button>
                <button type="button" onClick={() => { setChallenge(""); setCode(""); setErrorMessage(""); }}
                  className="cursor-pointer underline underline-offset-4">Change email</button>
              </div>
            </div>
          )}
          {token && (
            <>
              <div className="space-y-1.5">
                <label htmlFor="reset-password" className="block font-medium">New password</label>
                <div className="relative">
                  <Lock className={iconClass} size={16} aria-hidden="true" />
                  <input id="reset-password" type="password" autoFocus autoComplete="new-password" required minLength={12}
                    aria-describedby="reset-password-hint" value={password}
                    onChange={(event) => setPassword(event.target.value)} className={fieldClass + " pr-4"} />
                </div>
                <p id="reset-password-hint" className="text-xs text-stone-600">Use at least 12 characters.</p>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="reset-confirm-password" className="block font-medium">Confirm new password</label>
                <div className="relative">
                  <Lock className={iconClass} size={16} aria-hidden="true" />
                  <input id="reset-confirm-password" type="password" autoComplete="new-password" required
                    value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className={fieldClass + " pr-4"} />
                </div>
              </div>
            </>
          )}
          {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
          <button type="submit"
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-stone-950 px-4 font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-wait disabled:opacity-60 lg:h-12">
            {loading ? "Please wait..." : token ? "Update password" : challenge ? "Verify code" : "Send reset code"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </fieldset>
      </form>
      <div className="mt-4 border-t border-stone-200 pt-3 text-center text-sm lg:mt-6 lg:pt-5">
        <button type="button" disabled={loading} onClick={onBack}
          className="cursor-pointer font-semibold underline underline-offset-4 disabled:opacity-60">Back to sign in</button>
      </div>
    </>
  );
}
