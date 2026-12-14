"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export function AccordionItem({
  title,
  content,
  defaultOpen = false,
}: {
  title: string;
  content: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#d9d5cd] first:border-t">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
      >
        <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.01em] text-[#1c1c1a] group-hover:opacity-75 transition-opacity">
          {title}
        </span>
        <span
          className={`shrink-0 text-[#1c1c1a] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "rotate-45" : "rotate-0"
          }`}
          aria-hidden="true"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={1.6} />
        </span>
      </button>

      <div
        className={`grid transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0 pb-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[15px] leading-[1.65] text-[#6e6b65] max-w-[640px]">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}
