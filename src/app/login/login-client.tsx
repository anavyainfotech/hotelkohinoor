"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  Lock,
  Mail,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  // Form states
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      const safeCallbackUrl =
        callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//") && !callbackUrl.includes("\\")
          ? callbackUrl
          : "/my-bookings";

      const cleanPhone = phone.replace(/\D/g, "");
      const identifier = isRegister
        ? cleanPhone
        : phone.includes("@")
          ? phone.trim().toLowerCase()
          : cleanPhone;
      if (isRegister && cleanPhone.length < 10) {
        toast.error("Please enter a valid 10-digit mobile number");
        setLoading(false);
        return;
      }
      if (!identifier) {
        toast.error("Enter your mobile number or email address");
        setLoading(false);
        return;
      }

      if (password.length < 12) {
        toast.error("Password must be at least 12 characters long");
        setLoading(false);
        return;
      }

      if (isRegister) {
        // Real validation
        if (name.trim().length < 2) {
          toast.error("Please enter your full name (minimum 2 characters)");
          setLoading(false);
          return;
        }

        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone: cleanPhone,
            password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || "Failed to register account");
          setLoading(false);
          return;
        }

        toast.success("Account registered successfully! Logging you in...");

        const signInRes = await signIn("credentials", {
          identifier: cleanPhone,
          password,
          redirect: false,
        });

        if (signInRes?.error) {
          toast.error(signInRes.error);
          setIsRegister(false);
        } else {
          router.push(safeCallbackUrl);
          router.refresh();
        }
      } else {
        const res = await signIn("credentials", {
          identifier,
          password,
          redirect: false,
        });

        if (res?.error) {
          toast.error(res.error || "Invalid email/mobile number or password");
        } else {
          toast.success("Welcome back! Logged in successfully.");
          router.push(safeCallbackUrl);
          router.refresh();
        }
      }
    } catch {
      toast.error("Network or server issue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-neutral-900 font-poppins flex flex-col justify-center items-center p-4 sm:p-6 selection:bg-neutral-900 selection:text-white">
      {/* Pure Seamless Form Center Unit */}
      <main className="w-full max-w-sm sm:max-w-md mx-auto my-auto py-2 sm:py-4">
        {/* Brand Logo & Header - Right above the form */}
        <div className="text-center mb-5 sm:mb-6">
          <Link href="/" className="inline-flex flex-col items-center group mb-3">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
              <Image
                src="/kohinoor-logo.png"
                alt="Hotel Kohinoor Logo"
                width={56}
                height={56}
                className="object-contain group-hover:scale-105 transition-transform"
                priority
              />
            </div>
            <div className="flex flex-col -space-y-0.5 mt-1">
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.25em] uppercase text-neutral-500">
                HOTEL
              </span>
              <span className="text-lg sm:text-xl font-semibold tracking-wide text-neutral-900">
                KOHINOOR
              </span>
            </div>
          </Link>

          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900">
            {isRegister ? "Create Guest Account" : "Guest Sign In"}
          </h1>
          <p className="mt-1 text-xs text-neutral-600 font-normal">
            {isRegister
              ? "Join us to manage your stays and enjoy personalized concierge services."
              : "Sign in with your mobile number or email address to view and manage your reservations."}
          </p>
        </div>

        {/* Clean Natural Form with Tighter Vertical Spacing */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-xs font-medium text-neutral-800 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 text-neutral-400" size={16} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all placeholder:text-neutral-400 bg-transparent"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-neutral-800 mb-1">
              {isRegister ? "Mobile Number" : "Email Address or Mobile Number"}
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3 text-neutral-400" size={16} />
              <input
                type={isRegister ? "tel" : "text"}
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={isRegister ? "10-digit mobile number" : "Email address or mobile number"}
                className="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all placeholder:text-neutral-400 bg-transparent"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-neutral-800">
                Password
              </label>
              {!isRegister && (
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Contact hotel reception for credential assistance: +91 94310 88200")
                  }
                  className="text-[11px] text-neutral-500 hover:text-black cursor-pointer transition-colors"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 text-neutral-400" size={16} />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (minimum 12 characters)"
                className="w-full pl-10 pr-10 py-2 sm:py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all placeholder:text-neutral-400 bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2.5 sm:py-3 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-medium tracking-wide transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99]"
          >
            <span>{loading ? "Authenticating..." : isRegister ? "Create Account & Sign In" : "Sign In to Portal"}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-neutral-100 text-center">
          <p className="text-xs text-neutral-700 font-normal">
            {isRegister ? "Already registered with Hotel Kohinoor?" : "Visiting for the first time?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="font-semibold text-black underline underline-offset-4 hover:text-neutral-600 cursor-pointer ml-1 transition-colors"
            >
              {isRegister ? "Sign In here" : "Create guest account"}
            </button>
          </p>
        </div>
      </main>

      {/* Clean Bottom Footer */}
      <footer className="w-full py-2.5 px-4 text-center text-[11px] text-neutral-600 font-normal">
        <p>© 2026 Hotel Kohinoor, Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101. Secure Guest Access.</p>
      </footer>
    </div>
  );
}
