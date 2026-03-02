"use client";

import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans text-zinc-900 dark:text-zinc-50 selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-20">
        {/* HERO SECTION - MATCHES HOME */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-6 mb-32"
        >
          <div className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800 font-mono">
            RELENTIS_PROTOCOL // MISSION_CONTROL
          </div>
          <h1 className="text-6xl font-extrabold tracking-tighter sm:text-9xl leading-[0.85] max-w-4xl">
            The citation <br />
            <span className="text-zinc-400">standard for AI.</span>
          </h1>
          <p className="max-w-xl text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4">
            Traditional SEO is for human eyes. **GEO (Generative Engine Optimization)** is for the scrapers that build LLM context. We build the bridge.
          </p>
        </motion.section>

        {/* TECHNICAL DEEP DIVE - MATCHES HOME GRID */}
        <section className="mb-40 grid grid-cols-1 md:grid-cols-2 gap-20 border-t border-zinc-200 dark:border-zinc-800 pt-20">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-500 mb-4 font-mono">The Mission</h2>
            <h3 className="text-4xl font-bold tracking-tight mb-6">Own the Discovery Layer.</h3>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              When a technical leader asks an AI for a vendor comparison, they don't see your marketing blogs. They see the AI's summary of your technical specs. 
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              RelentisHQ ensures your technical documentation is the **Source of Truth** for the entire generative web.
            </p>
          </div>

          <div className="bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6 font-mono">Active Statistics</h4>
            <div className="space-y-6">
              <div>
                <p className="text-sm mb-2 font-bold flex justify-between"><span>CITATION DOMINANCE</span> <span className="text-emerald-500">+88%</span></p>
                <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1 }} className="h-full bg-emerald-500" />
                </div>
              </div>
              <div>
                <p className="text-sm mb-2 font-bold flex justify-between"><span>HALLUCINATION REDUCTION</span> <span className="text-emerald-500">-92%</span></p>
                <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1.2 }} className="h-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REUSE THE CTA STYLE FROM HOME */}
        <section className="rounded-[4rem] bg-black p-12 text-center text-white dark:bg-white dark:text-black sm:p-24 shadow-2xl mb-20">
          <h2 className="text-5xl font-extrabold mb-6 tracking-tighter">Ready to secure your share?</h2>
          <p className="text-zinc-400 dark:text-zinc-500 mb-10 text-xl max-w-xl mx-auto italic">Join the pilot program and dominate AI search results.</p>
          <motion.a href="/contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-2xl bg-emerald-500 px-10 py-5 font-bold text-black shadow-2xl transition-all inline-block">
             Request Pilot Access
          </motion.a>
        </section>
      </main>

      <footer className="py-20 text-center border-t border-zinc-200 dark:border-zinc-800 opacity-50">
        <p className="text-sm font-mono tracking-widest uppercase italic">RelentisHQ // Bangalore // 2026</p>
      </footer>
    </div>
  );
}