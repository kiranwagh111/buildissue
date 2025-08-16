"use client";
import { useEffect, useRef, useState } from "react";

interface PopupFormProps {
  onClose: () => void;
}

type Field = "name" | "phone" | "email" | "city" | "message";

export default function PopupForm({ onClose }: PopupFormProps) {
  // ─────────────────────────────────── FORM STATE
  const [data, setData] = useState<Record<Field, string>>({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const liveRef = useRef<HTMLParagraphElement>(null);

  // ─────────────────────────────────── HELPERS
  const validate = () => {
    const next: Partial<Record<Field, string>> = {};

    // Phone validation
    if (!data.phone.trim()) {
      next.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(data.phone.trim())) {
      next.phone = "Please enter a 10-digit number.";
    }

    // Email validation (required)
    if (!data.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    return next;
  };

  // ─────────────────────────────────── HANDLERS
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target as { name: Field; value: string };
    setData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined })); // clear field error while typing
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      liveRef.current?.focus(); // announce first error
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("✅ Form submitted:", data);
      onClose();
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─────────────────────────────────── UX ENHANCEMENTS
  // close on ⎋ or outside-click
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const click = (e: MouseEvent) =>
      (e.target as HTMLElement).dataset.overlay && onClose();
    window.addEventListener("keydown", key);
    window.addEventListener("mousedown", click);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("mousedown", click);
    };
  }, [onClose]);

  // trap focus inside modal
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const focusable = el.querySelectorAll<HTMLElement>(
      "button, input, textarea",
    );

    // Convert NodeList to Array and get first/last elements
    const focusableArray = Array.from(focusable);
    const firstFocusable = focusableArray[0];
    const lastFocusable = focusableArray[focusableArray.length - 1];

    // Focus first element when modal opens
    firstFocusable?.focus();

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    };

    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, []);

  // ─────────────────────────────────── RENDER
  return (
    <div
      data-overlay
      className="fixed inset-0 z-50 flex items-center justify-center 
                 bg-black/60 backdrop-blur-sm
                 px-4 sm:px-6 lg:px-8
                 pt-16 sm:pt-20 md:pt-24 lg:pt-28
                 pb-6 sm:pb-8 md:pb-12 lg:pb-16"
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-heading"
        className="relative w-full 
                   max-w-sm xs:max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl
                   overflow-y-auto max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh]
                   rounded-xl sm:rounded-2xl 
                   bg-gradient-to-br from-white via-amber-50/30 to-orange-50/40 
                   dark:from-gray-900 dark:via-amber-950/30 dark:to-orange-950/40
                   backdrop-blur-md
                   border border-amber-200/50 dark:border-amber-800/50
                   shadow-2xl shadow-amber-500/20 dark:shadow-amber-900/40
                   p-5 sm:p-6 md:p-7 lg:p-8
                   animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 
                     text-gray-400 hover:text-amber-600 dark:text-gray-500 dark:hover:text-amber-400
                     transition-colors duration-200 
                     p-1.5 rounded-full hover:bg-amber-100/80 dark:hover:bg-amber-900/40
                     disabled:opacity-50 z-10"
          aria-label="Close dialog"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-5 sm:mb-6 md:mb-8 pr-12 sm:pr-16">
          <div className="flex items-center gap-3 sm:gap-4 mb-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h2
              id="contact-heading"
              className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white"
            >
              Get In Touch
            </h2>
          </div>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>

        {/* Live error region */}
        <p ref={liveRef} aria-live="assertive" className="sr-only">
          {Object.values(errors)[0]}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Name */}
          <div className="space-y-2">
            <label
              className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={data.name}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter your full name"
              className="w-full px-3 py-2.5 sm:px-4 sm:py-3 
                         text-sm sm:text-base
                         bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                         border border-amber-200 dark:border-amber-800
                         rounded-lg sm:rounded-xl
                         text-gray-900 dark:text-white
                         placeholder-gray-500 dark:placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                         hover:border-amber-300 dark:hover:border-amber-700
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label
              className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200"
              htmlFor="phone"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              pattern="[0-9]{10}"
              value={data.phone}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter 10-digit mobile number"
              className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 
                         text-sm sm:text-base
                         bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                         border rounded-lg sm:rounded-xl
                         text-gray-900 dark:text-white
                         placeholder-gray-500 dark:placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                         hover:border-amber-300 dark:hover:border-amber-700
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed ${
                           errors.phone
                             ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                             : "border-amber-200 dark:border-amber-800"
                         }`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <p
                id="phone-error"
                className="text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label
              className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200"
              htmlFor="email"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={data.email}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter your email address"
              className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 
                         text-sm sm:text-base
                         bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                         border rounded-lg sm:rounded-xl
                         text-gray-900 dark:text-white
                         placeholder-gray-500 dark:placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                         hover:border-amber-300 dark:hover:border-amber-700
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed ${
                           errors.email
                             ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                             : "border-amber-200 dark:border-amber-800"
                         }`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p
                id="email-error"
                className="text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {errors.email}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-2">
            <label
              className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200"
              htmlFor="city"
            >
              City
            </label>
            <input
              id="city"
              name="city"
              type="text"
              value={data.city}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter your city"
              className="w-full px-3 py-2.5 sm:px-4 sm:py-3 
                         text-sm sm:text-base
                         bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                         border border-amber-200 dark:border-amber-800
                         rounded-lg sm:rounded-xl
                         text-gray-900 dark:text-white
                         placeholder-gray-500 dark:placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                         hover:border-amber-300 dark:hover:border-amber-700
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label
              className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200"
              htmlFor="message"
            >
              Message{" "}
              <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={data.message}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Tell us how we can help you..."
              className="w-full px-3 py-2.5 sm:px-4 sm:py-3 
                         text-sm sm:text-base
                         bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                         border border-amber-200 dark:border-amber-800
                         rounded-lg sm:rounded-xl
                         text-gray-900 dark:text-white
                         placeholder-gray-500 dark:placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                         hover:border-amber-300 dark:hover:border-amber-700
                         transition-all duration-200
                         resize-none
                         disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 sm:flex-none px-5 py-2.5 sm:px-6 sm:py-3
                         text-sm sm:text-base font-semibold
                         text-gray-700 dark:text-gray-200
                         bg-gray-100/90 dark:bg-gray-700/90 backdrop-blur-sm
                         border border-gray-300 dark:border-gray-600
                         rounded-lg sm:rounded-xl
                         hover:bg-gray-200 dark:hover:bg-gray-600
                         focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 sm:flex-none px-5 py-2.5 sm:px-6 sm:py-3
                         text-sm sm:text-base font-bold
                         text-white
                         bg-gradient-to-r from-amber-500 via-orange-500 to-red-500
                         hover:from-amber-600 hover:via-orange-600 hover:to-red-600
                         focus:from-amber-600 focus:via-orange-600 focus:to-red-600
                         rounded-lg sm:rounded-xl
                         shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40
                         focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed
                         disabled:hover:shadow-lg
                         flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="w-4 h-4 animate-spin"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  Send Message
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
