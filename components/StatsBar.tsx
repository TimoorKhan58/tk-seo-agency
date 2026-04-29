"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Clients Served" },
  { value: "100/100", label: "SEO Score Achieved" },
  { value: "Page 1", label: "Google Rankings" },
  { value: "99/100", label: "Performance Score" },
];

export function StatsBar() {
  return (
    <section className="border-y border-primary/10 bg-primary text-background">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="text-center sm:text-left"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <p className="text-3xl font-bold text-accent lg:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-sm font-medium text-background/80">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
