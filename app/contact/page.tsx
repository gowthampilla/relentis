"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { capturePilotLead } from "../actions";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);

  async function handleForm(formData: FormData) {
    setIsPending(true);
    await capturePilotLead(formData);
    setIsPending(false);
    setIsSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans text-zinc-900 dark:text-zinc-50 selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <main className="flex items-center justify-center px-6 py-20 min-h-[80vh]">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div 
              key="form" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl rounded-[4rem] bg-black p-12 sm:p-20 text-white shadow-2xl dark:bg-white dark:text-black border border-zinc-800 dark:border-zinc-200"
            >
              <h1 className="text-5xl font-extrabold mb-4 tracking-tighter italic">Enterprise Pilot.</h1>
              <p className="text-zinc-400 dark:text-zinc-500 mb-12 text-xl">Deploy the GEO Data Layer to your infrastructure.</p>
              
              <form action={handleForm} className="flex flex-col gap-4">
                <div className="space-y-1.5">
                   <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">Work Email</label>
                   <input name="email" type="email" placeholder="cto@enterprise.com" required className="h-16 w-full rounded-2xl bg-zinc-900 px-6 text-xl text-white outline-none ring-1 ring-zinc-800 focus:ring-emerald-500 dark:bg-zinc-100 dark:text-black dark:ring-zinc-200" />
                </div>
                <div className="space-y-1.5">
                   <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">Company Domain</label>
                   <input name="domain" type="text" placeholder="enterprise.com" required className="h-16 w-full rounded-2xl bg-zinc-900 px-6 text-xl text-white outline-none ring-1 ring-zinc-800 focus:ring-emerald-500 dark:bg-zinc-100 dark:text-black dark:ring-zinc-200" />
                </div>
                <motion.button 
                  disabled={isPending} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} type="submit" 
                  className="h-16 rounded-2xl bg-emerald-500 px-8 mt-6 font-bold text-black hover:bg-emerald-400 transition-all shadow-xl disabled:opacity-50"
                >
                  {isPending ? "Connecting..." : "Request Access"}
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
              className="text-center bg-white dark:bg-zinc-900 p-20 rounded-[4rem] shadow-2xl border border-zinc-200 dark:border-zinc-800"
            >
              <div className="mx-auto h-24 w-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 mb-10 shadow-inner">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="text-5xl font-extrabold mb-6 tracking-tighter dark:text-white">Request Logged.</h2>
              <p className="text-2xl text-zinc-500">**Our team will be in touch** within 24 hours.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}