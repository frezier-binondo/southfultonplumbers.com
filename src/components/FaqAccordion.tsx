"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export interface AccordionItem {
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "border-[#0369A1]/40 bg-white shadow-md shadow-sky-950/5"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
            >
              <span className="flex flex-col gap-1">
                {item.category && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9531E]">
                    {item.category}
                  </span>
                )}
                <span className="font-heading text-base sm:text-lg font-bold text-[#0B1F33]">
                  {item.question}
                </span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0369A1] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <motion.div
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 sm:px-6 text-slate-600 leading-relaxed text-[15px] sm:text-base">
                {item.answer}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
