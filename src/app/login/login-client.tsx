"use client";

import * as React from "react";
import Image from "next/image";
import { SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  Lock,
  User,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import PasswordResetForm from "./password-reset-form";

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = React.useState(false);
  const [isResetting, setIsResetting] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const [name, setName] = React.useState("");
  const [identity, setIdentity] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [challenge, setChallenge] = React.useState("");
  const [code, setCode] = React.useState("");

  const requestCode = async () => {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send", email: identity }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not send a verification code.");

    setChallenge(data.challenge);
    setCode("");
    toast.success("Check your email for the verification code.");
  };

  const resendCode = async () => {
    setLoading(true);
    try {
      await requestCode();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not resend the code.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const identifier = identity.includes("@") || isRegister
        ? identity.trim().toLowerCase()
        : identity.replace(/\D/g, "");

      if (isRegister) {
        if (!challenge) {
          await requestCode();
          return;
        }

        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify", email: identifier, challenge, code, name, password }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not create your account.");

        setChallenge("");
        setCode("");
        setIsRegister(false);
        toast.success("Email verified. Your account is ready.");
      }

      const result = await signIn("credentials", { identifier, password, redirect: false });
      if (!result?.ok || result.error) {
        toast.error(result?.error || "Could not sign in. Please try again.");
        return;
      }

      const callback = new URLSearchParams(window.location.search).get("callbackUrl");
      const safeCallback = callback?.startsWith("/") && !callback.startsWith("//") && !/[\\\u0000-\u0020]/.test(callback)
        ? callback
        : "/my-bookings";
      router.push(safeCallback);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const field = "h-11 w-full rounded-lg border border-stone-300 bg-white pl-11 text-base placeholder:text-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-800 sm:text-sm lg:h-12";
  const icon = "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500";

  return (
    <main className="grid min-h-dvh bg-white font-poppins text-stone-900 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-stone-800 lg:block">
        <Image src={SUPER_DELUXE_COVER_IMAGE} alt="Super Deluxe room at Hotel Kohinoor" fill sizes="50vw" loading="eager" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-10 pb-10 pt-24 text-white">
          <div className="mb-4 h-0.5 w-10 bg-[var(--gold)]" />
          <p className="text-2xl font-medium">Hotel Kohinoor</p>
          <p className="mt-1 text-sm text-stone-200">Bhabua, Kaimur</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col px-5 py-3 sm:px-10 lg:px-12 lg:py-7">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm text-stone-700 hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>

        <div className="mx-auto my-auto w-full max-w-sm py-4 lg:py-9">
          <Link href="/" className="mb-3 inline-flex items-center gap-3 lg:mb-7">
            <Image src="/kohinoor-logo.png" alt="" width={44} height={44} className="size-9 object-contain lg:size-11" />
            <span className="text-sm font-semibold tracking-wide">Hotel Kohinoor</span>
          </Link>
          {isResetting ? (
            <PasswordResetForm
              initialEmail={identity.includes("@") ? identity : ""}
              fieldClass={field}
              iconClass={icon}
              onBack={() => setIsResetting(false)}
              onComplete={(email) => {
                setIdentity(email);
                setIsResetting(false);
              }}
            />
          ) : (
          <>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {isRegister ? "Create an account" : "Guest sign in"}
          </h1>
          {!isRegister && <p className="mt-2 text-sm leading-relaxed text-stone-600">Sign in to view and manage your reservations.</p>}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-sm lg:mt-7 lg:space-y-4" aria-busy={loading}>
            {!challenge && (
              <>
                {isRegister && (
                  <div className="space-y-1.5">
                    <label htmlFor="guest-name" className="block font-medium">Full name</label>
                    <div className="relative">
                      <User className={icon} size={16} aria-hidden="true" />
                      <input
                        id="guest-name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className={field + " pr-4"}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="guest-identifier" className="block font-medium">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className={icon} size={16} aria-hidden="true" />
                    <input
                      id="guest-identifier"
                      type={isRegister ? "email" : "text"}
                      autoComplete="username"
                      autoCapitalize="none"
                      required
                      value={identity}
                      onChange={(e) => setIdentity(e.target.value)}
                      placeholder={isRegister ? "you@example.com" : "Email or existing mobile number"}
                      className={field + " pr-4"}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <label htmlFor="guest-password" className="font-medium">Password</label>
                    {!isRegister && (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          setPassword("");
                          setShowPassword(false);
                          setIsResetting(true);
                        }}
                        className="cursor-pointer text-xs font-medium text-stone-700 underline-offset-4 hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className={icon} size={16} aria-hidden="true" />
                    <input
                      id="guest-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isRegister ? "new-password" : "current-password"}
                      aria-describedby={isRegister ? "guest-password-hint" : undefined}
                      required
                      minLength={isRegister ? 12 : undefined}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={field + " pr-12"}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center text-stone-500 hover:text-stone-900"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {isRegister && <p id="guest-password-hint" className="text-xs text-stone-600">Use at least 12 characters.</p>}
                </div>
              </>
            )}

            {isRegister && challenge && (
              <div className="space-y-2">
                <label htmlFor="guest-code" className="block font-medium">Email verification code</label>
                <input
                  key={challenge}
                  id="guest-code"
                  autoFocus
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  className="h-12 w-full rounded-lg border border-stone-300 bg-white px-4 text-base tracking-widest focus:outline-none focus:ring-1 focus:ring-stone-800"
                  aria-describedby="guest-code-hint"
                />
                <p id="guest-code-hint" className="break-words text-xs text-stone-600">Enter the 6-digit code sent to {identity}. It expires in 10 minutes.</p>
                <div className="flex flex-wrap gap-4 text-xs">
                  <button type="button" disabled={loading} onClick={resendCode} className="cursor-pointer underline underline-offset-4 disabled:opacity-60">Resend code</button>
                  <button type="button" disabled={loading} onClick={() => { setChallenge(""); setCode(""); }} className="cursor-pointer underline underline-offset-4 disabled:opacity-60">Change email</button>
                </div>
              </div>
            )}


            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-stone-950 px-4 font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-wait disabled:opacity-60 lg:h-12"
            >
              {loading ? "Please wait..." : isRegister ? (challenge ? "Verify and create account" : "Send verification code") : "Sign in"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-4 border-t border-stone-200 pt-3 lg:mt-6 lg:pt-5 text-center text-sm text-stone-600">
            {isRegister ? "Already have an account?" : "New to Hotel Kohinoor?"}{" "}
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setIsRegister(!isRegister);
                setChallenge("");
                setCode("");
                setShowPassword(false);
              }}
              className="cursor-pointer font-semibold text-stone-900 underline underline-offset-4 hover:text-stone-600 disabled:opacity-60"
            >
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </div>
          </>
          )}
        </div>
      </div>
    </main>
  );
}
