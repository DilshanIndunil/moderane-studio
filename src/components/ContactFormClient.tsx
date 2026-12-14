"use client";

import React, { useState } from "react";
import { ModButton } from "./UI";

const SUBJECT_OPTIONS = [
  "Order Support",
  "Product Question",
  "Returns & Exchanges",
  "Business Inquiry",
  "Something Else",
];

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setOrderNumber("");
      setMessage("");
    }, 650);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[780px] flex flex-col gap-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="text-[13px] font-medium text-[#1c1c1a]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status === "success") setStatus("idle");
            }}
            placeholder="Your full name"
            className="w-full px-4 py-3.5 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] text-[#1c1c1a] placeholder:text-[#6e6b65]/75 focus:outline-none focus:border-[#1c1c1a]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="text-[13px] font-medium text-[#1c1c1a]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "success") setStatus("idle");
            }}
            placeholder="you@example.com"
            className="w-full px-4 py-3.5 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] text-[#1c1c1a] placeholder:text-[#6e6b65]/75 focus:outline-none focus:border-[#1c1c1a]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-order"
            className="text-[13px] font-medium text-[#1c1c1a]"
          >
            Order Number (Optional)
          </label>
          <input
            id="contact-order"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="e.g. MOD-104829"
            className="w-full px-4 py-3.5 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] text-[#1c1c1a] placeholder:text-[#6e6b65]/75 focus:outline-none focus:border-[#1c1c1a]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-subject"
            className="text-[13px] font-medium text-[#1c1c1a]"
          >
            Subject
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3.5 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] text-[#1c1c1a] focus:outline-none focus:border-[#1c1c1a]"
          >
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-[13px] font-medium text-[#1c1c1a]"
        >
          Your Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status === "success") setStatus("idle");
          }}
          placeholder="How can our team help you?"
          className="w-full px-4 py-3.5 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] text-[#1c1c1a] placeholder:text-[#6e6b65]/75 focus:outline-none focus:border-[#1c1c1a] resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <ModButton
          type="submit"
          submitSize
          variant="dark"
          disabled={status === "loading"}
          label={
            status === "loading"
              ? "Sending…"
              : status === "success"
              ? "Thank you"
              : "Send Message"
          }
        />
        {status === "success" && (
          <p className="text-[14px] text-[#1c1c1a]">
            Message received. Our support team will respond within 1 business day.
          </p>
        )}
      </div>
    </form>
  );
}
