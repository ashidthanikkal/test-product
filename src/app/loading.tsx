"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="min-h-screen p-6 mx-auto max-w-screen-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="rounded-xl bg-white p-3 shadow-sm"
            initial={false}  
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05,
            }}
          >
            {/* Image skeleton */}
            <div className="h-40 w-full rounded-lg bg-gray-200" />

            {/* Text skeletons */}
            <div className="mt-4 space-y-2">
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-4 w-1/2 rounded bg-gray-200" />
            </div>

            {/* Price skeleton */}
            <div className="mt-4 h-5 w-1/3 rounded bg-gray-200" />

            {/* Button skeleton */}
            <div className="mt-5 h-9 w-full rounded-lg bg-gray-200" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
