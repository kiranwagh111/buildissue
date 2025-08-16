"use client";

import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import FloatingActions from "../FloatingActions";

/* helper: detect mobile */
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    handler();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
};

export default function Hero() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isMobile = useIsMobile();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Image arrays for different screen sizes
  const mobileImages = ["images/team/gram500.webp", "images/team/gram900.webp"];
  const desktopImages = [
    "images/team/gram900.webp",
    "images/team/gram500.webp",
  ];

  // Get current image array based on screen size
  const imageArray = isMobile ? mobileImages : desktopImages;
  const backgroundImage = imageArray[currentImageIndex];

  // Auto-cycle images every 5 seconds with smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex(
          (prevIndex) => (prevIndex + 1) % imageArray.length,
        );
        setIsTransitioning(false);
      }, 500); // Half-second transition
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [imageArray.length]);

  // Reset image loading state when image changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [backgroundImage]);

  // Preload images for smooth transitions
  useEffect(() => {
    imageArray.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [imageArray]);

  return (
    <header
      ref={ref}
      id="home"
      className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-amber-900 to-orange-900"
    >
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 bg-amber-600 text-white px-3 py-2 rounded-lg z-50 text-sm font-medium transition-all duration-200 focus:ring-2 focus:ring-amber-300"
      >
        Skip to main content
      </a>

      {/* Enhanced Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          {!imageError && (
            <motion.div
              key={currentImageIndex}
              initial={{
                scale: 1.1,
                opacity: 0,
                filter: "blur(4px)",
              }}
              animate={{
                scale: 1.05,
                opacity: imageLoaded ? 0.85 : 0.6,
                filter: "blur(0px)",
              }}
              exit={{
                scale: 1,
                opacity: 0,
                filter: "blur(2px)",
              }}
              transition={{
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smooth effect
              }}
              className="tp-bgimg defaultimg w-full h-full absolute inset-0"
              style={{
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundImage: `url("${backgroundImage}")`,
                visibility: "inherit",
                zIndex: 20,
              }}
            >
              {/* Hidden image for loading detection */}
              <img
                src={backgroundImage}
                alt=""
                className="hidden"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fallback Background with animation */}
        {imageError && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.9, scale: 1.05 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url(/images/chai-hero-fallback.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          />
        )}

        {/* Dynamic Overlay with breathing effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 lg:from-black/80 lg:via-black/60 lg:to-black/20"
          animate={{
            opacity: [0.8, 0.9, 0.8],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <FloatingActions />

      {/* Main Content Container - PROPER HEADER PADDING ALIGNMENT */}
      <div
        className="relative z-10 h-full flex items-center"
        style={{
          paddingTop: "var(--header-height-xs, 56px)", // Space for fixed header
          paddingLeft: "var(--header-padding-x, 1rem)", // Match header horizontal padding
          paddingRight: "var(--header-padding-x, 1rem)", // Match header horizontal padding
        }}
      >
        <div className="w-full max-w-7xl mx-auto">
          {/* Left-Aligned Content with proper padding structure */}
          <motion.div
            className="max-w-5xl"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="space-y-6 sm:space-y-8 text-left py-8 lg:py-0">
              {/* Mobile-Friendly Hero Headline */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <h1 className="font-black leading-[1.1] text-pretty text-white max-w-[95vw] text-[1.08rem] xs:text-[1.22rem] sm:text-[1.47rem] md:text-[1.72rem] lg:text-[1.96rem] xl:text-[2.2rem] 2xl:text-[2.45rem] tracking-tight">
                  {/* Mobile: "Taste the Success" on one line, Desktop: split */}
                  <motion.span
                    className="inline sm:block mb-1 sm:mb-2"
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    Taste&nbsp;the&nbsp;
                  </motion.span>

                  <motion.span
                    className="inline sm:block bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl mb-1 sm:mb-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1, delay: 0.6 }}
                  >
                    Success
                  </motion.span>

                  {/* Always its own line */}
                  <motion.span
                    className="block mb-1 sm:mb-2"
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    in&nbsp;Every&nbsp;Sip
                  </motion.span>

                  {/* Accent line */}
                  <motion.span
                    className="block text-amber-400 drop-shadow-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, delay: 1 }}
                  >
                    Graduate&nbsp;Chai!
                  </motion.span>
                </h1>
              </motion.div>

              {/* Enhanced CTA Section */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4 sm:pt-6"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 1.2 }}
              >
                <motion.a
                  href="#products"
                  className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white font-bold px-8 py-4 sm:px-10 sm:py-5 text-base sm:text-lg rounded-2xl shadow-2xl hover:shadow-amber-500/30 transition-all duration-500 overflow-hidden w-fit min-w-[200px] sm:min-w-[220px]"
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    boxShadow: "0 25px 50px -12px rgba(251, 191, 36, 0.4)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Button background animation */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.5 }}
                  />

                  <motion.svg
                    className="w-5 h-5 sm:w-6 sm:h-6 relative z-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </motion.svg>
                  <span className="relative z-10">Explore Products</span>
                </motion.a>
              </motion.div>

              {/* Enhanced Image Cycle Indicators */}
              <motion.div
                className="flex gap-2 sm:gap-3 pt-6 sm:pt-8"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 1.4 }}
              >
                {imageArray.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`rounded-full transition-all duration-500 cursor-pointer ${
                      index === currentImageIndex
                        ? "bg-gradient-to-r from-amber-400 to-orange-400 w-10 sm:w-12 h-3 shadow-lg shadow-amber-400/40"
                        : "bg-white/30 hover:bg-white/50 w-3 h-3"
                    }`}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator - ALIGNED WITH CONTENT PADDING */}
      <motion.div
        className="absolute bottom-8 sm:bottom-10"
        style={{
          left: "var(--header-padding-x, 1rem)", // Match header left padding
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 1.8 }}
      >
        <motion.a
          href="#products"
          aria-label="Scroll to next section"
          className="flex items-center gap-2 sm:gap-3 text-white/70 hover:text-white transition-all duration-300 group"
          whileHover={{ y: -2 }}
        >
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm font-semibold mb-2 sm:mb-3 uppercase tracking-widest">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="group-hover:text-amber-400 transition-colors duration-300"
            >
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-lg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </div>
        </motion.a>
      </motion.div>
    </header>
  );
}
