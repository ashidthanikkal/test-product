"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 text-center">
      <motion.h1
        className="text-7xl font-bold text-black"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        404
      </motion.h1>

      <motion.p
        className="mt-4 text-gray-600"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        The page you’re looking for doesn’t exist.
      </motion.p>

      <motion.div
        className="mt-6"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          href="/"
          className="rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800 transition"
        >
          Go back home
        </Link>
      </motion.div>
    </div>
  );
}
