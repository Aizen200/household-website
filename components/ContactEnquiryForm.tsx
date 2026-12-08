"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND, buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("Furniture & Utensils");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `Hi ${BRAND.name}!`,
      name ? `My name is ${name}.` : "",
      city ? `City: ${city}.` : "",
      `Enquiry area: ${category}.`,
      message.trim()
        ? `Message: ${message.trim()}`
        : "I'd like to enquire about availability and delivery.",
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join(" "));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-sand p-7 md:p-10 space-y-6">
      <div>
        <h2 className="text-[26px] font-light text-ink">Write your enquiry</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13px] text-subtle mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-alabaster px-3.5 py-3 text-[14px] text-ink placeholder:text-subtle focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-city"
            className="block text-[13px] text-subtle mb-1.5"
          >
            City
          </label>
          <input
            id="contact-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Jaipur / Mumbai / Bengaluru"
            className="w-full bg-alabaster px-3.5 py-3 text-[14px] text-ink placeholder:text-subtle focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-category"
          className="block text-[13px] text-subtle mb-1.5"
        >
          Category
        </label>
        <select
          id="contact-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-alabaster px-3.5 py-3 text-[14px] text-ink focus:outline-none"
        >
          <option value="Furniture & Utensils">General Furniture &amp; Utensils</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[13px] text-subtle mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Which chair, table, brass vessel, or tableware set are you looking for?"
          className="w-full bg-alabaster px-3.5 py-3 text-[14px] text-ink placeholder:text-subtle focus:outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-ink text-bone py-3.5 px-6 text-[14px] tracking-[0.04em] hover:bg-moss transition-colors cursor-pointer"
      >
        Send on WhatsApp
      </button>
    </form>
  );
}
