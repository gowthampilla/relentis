"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "../app/components/Navbar";
import { captureAuditLead } from "./actions";

// --- DATA: 8 STRATEGIC TESTIMONIALS ---
const row1 = [
  { name: "Aditya V.", role: "VP Engineering, DataFlow", quote: "RelentisHQ helped us inject our latest API specs. Citation accuracy jumped 60%." },
  { name: "Sarah Chen", role: "CTO, CloudScale", quote: "The only GEO layer that treats Perplexity as a primary search channel. Vital for B2B." },
  { name: "Rahul M.", role: "Founder, NexaAuth", quote: "We were invisible to Claude until we deployed the Relentis machine-readable layer." },
  { name: "Elena G.", role: "Head of DevRel, API-First", quote: "Our technical docs are finally being cited correctly by OpenAI's search models." },
];

const row2 = [
  { name: "Vikram S.", role: "CEO, Bangalore-AI", quote: "The ROI on citation dominance is higher than traditional SEO for 2026 startups." },
  { name: "Jason K.", role: "Product Lead, InfraNode", quote: "Automated citation monitoring saved us 40 hours of manual technical SEO monthly." },
  { name: "Meera P.", role: "CTO, FinGuard", quote: "Security-first GEO injection. It’s the infrastructure every fintech needs right now." },
  { name: "David L.", role: "Architecture Lead, SaaS-Pro", quote: "Structured data injection is the only way to ensure LLMs don't hallucinate your specs." },
];

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);

  async function handleForm(formData: FormData) {
    setIsPending(true);
    await captureAuditLead(formData);
    setIsPending(false);
    setIsSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans text-zinc-900 dark:text-zinc-50 selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      
      {/* 1. NAVIGATION (Integrated Mobile Toggle) */}
      <Navbar />

      <main>
        {/* 2. HERO SECTION */}
        <section className="mx-auto max-w-5xl px-6 py-20 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex flex-col gap-6"
          >
            <div className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/30">
              GEO Infrastructure v1.0 • LIVE
            </div>
            <h1 className="text-6xl font-extrabold tracking-tighter sm:text-9xl leading-[0.85] max-w-4xl">
              AI is reading <br />
              <span className="text-zinc-400">your specs wrong.</span>
            </h1>
            <p className="max-w-xl text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4">
              Generative Engines don't browse your website—they ingest your data logic. We ensure Claude, Perplexity, and OpenAI cite <strong>you</strong> as the primary technical source.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8">
               <Link href="#audit" className="rounded-2xl bg-black px-10 py-5 font-bold text-white dark:bg-white dark:text-black shadow-2xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors inline-block text-lg">
                  Get Your AI Visibility Audit
               </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* 3. TECHNICAL PROTOCOL (HOW IT WORKS) */}
        <section className="mx-auto max-w-5xl px-6 py-32 border-t border-zinc-200 dark:border-zinc-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-500 mb-4 font-mono">The Protocol</h2>
              <h3 className="text-5xl font-bold tracking-tight mb-8 leading-tight">We bridge the <br/>Citation Gap.</h3>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                When a CTO asks an AI for a technical comparison, the model ignores marketing fluff. It seeks high-density, machine-readable specifications.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { id: "01", title: "GEO Simulation", desc: "We run your domain through 10,000+ prompts to map citation gaps in LLM training sets." },
                { id: "02", title: "Data Injection", desc: "We deploy a hidden, machine-readable layer (llms.txt) that feeds technical logic directly to AI scrapers." },
                { id: "03", title: "Citation Sync", desc: "Our engine tracks model weight shifts in real-time to ensure you maintain your 'Source of Truth' status." }
              ].map((step) => (
                <motion.div key={step.id} whileHover={{ x: 10 }} className="p-6 rounded-2xl border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-white dark:hover:bg-zinc-950 transition-all">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold font-mono text-sm">{step.id}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{step.title}</h4>
                      <p className="text-zinc-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        

        {/* 4. INFINITE SCROLL TESTIMONIALS (MARQUEE) */}
        <section className="py-32 bg-zinc-900 dark:bg-zinc-950 overflow-hidden mb-40">
          <div className="text-center mb-16 px-6">
             <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-500 mb-4 font-mono">Verified by Early Adopters</h2>
          </div>

          <div className="flex mb-8 overflow-hidden">
            <motion.div 
              animate={{ x: [0, -1920] }} 
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...row1, ...row1, ...row1].map((t, i) => (
                <div key={i} className="w-[400px] p-8 rounded-3xl bg-zinc-800/50 border border-zinc-700 text-white shrink-0">
                  <p className="text-lg italic mb-6 whitespace-normal text-zinc-300">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-xs">{t.name[0]}</div>
                    <div>
                      <p className="font-bold text-sm">{t.name}</p>
                      <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex overflow-hidden">
            <motion.div 
              animate={{ x: [-1920, 0] }} 
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...row2, ...row2, ...row2].map((t, i) => (
                <div key={i} className="w-[400px] p-8 rounded-3xl bg-zinc-800/50 border border-zinc-700 text-white shrink-0">
                  <p className="text-lg italic mb-6 whitespace-normal text-zinc-300">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-xs">{t.name[0]}</div>
                    <div>
                      <p className="font-bold text-sm">{t.name}</p>
                      <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 5. AUDIT FORM (LEAD CAPTURE) */}
        <section id="audit" className="mx-auto max-w-5xl px-6 pb-40">
          <div className="relative overflow-hidden rounded-[4rem] bg-black p-12 text-center text-white dark:bg-white dark:text-black sm:p-24 shadow-2xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div key="form" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-xl mx-auto">
                  <h2 className="text-5xl font-extrabold mb-6 tracking-tighter italic text-emerald-500">Secure your AI share.</h2>
                  <p className="text-zinc-400 dark:text-zinc-500 mb-12 text-xl leading-relaxed">
                    Enter your domain. We will run a custom Generative Engine Audit and show you where you're losing citations.
                  </p>
                  <form action={handleForm} className="flex flex-col gap-4">
                    <input 
                      name="domain" 
                      type="text" 
                      placeholder="enterprise.com" 
                      required 
                      className="h-16 w-full rounded-2xl bg-zinc-900 border-none px-6 text-xl text-white outline-none ring-1 ring-zinc-800 focus:ring-emerald-500 dark:bg-zinc-100 dark:text-black dark:ring-zinc-200" 
                    />
                    <motion.button 
                      disabled={isPending} 
                      whileHover={{ scale: 1.01 }} 
                      whileTap={{ scale: 0.99 }} 
                      type="submit" 
                      className="h-16 rounded-2xl bg-emerald-500 px-8 font-bold text-black hover:bg-emerald-400 transition-all disabled:opacity-50 shadow-xl"
                    >
                      {isPending ? "Connecting to Engine..." : "Run Free Audit"}
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
                  <div className="mx-auto h-24 w-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 mb-10 shadow-inner">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h2 className="text-5xl font-extrabold mb-6 tracking-tighter">Analysis Queued.</h2>
                  <p className="text-2xl text-zinc-400">**Our team will be in touch** within 24 hours with your report.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <footer className="py-20 text-center border-t border-zinc-200 dark:border-zinc-800 opacity-50">
        <p className="text-sm font-mono tracking-widest uppercase italic">RelentisHQ // Built in Bangalore // 2026</p>
      </footer>
    </div>
  );
}