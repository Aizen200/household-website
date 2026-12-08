"use client";

import { useState } from "react";
import type { ProductItem } from "@/lib/catalog";
import { buildItemEnquiryUrl } from "@/lib/whatsapp";

interface ItemEnquiryBoxProps {
  item: ProductItem;
}

export function ItemEnquiryBox({ item }: ItemEnquiryBoxProps) {
  const [deliveryMode, setDeliveryMode] = useState<"pickup" | "delivery">(
    "delivery"
  );
  const [note, setNote] = useState("");

  const waUrl = buildItemEnquiryUrl({
    name: item.name,
    sku: item.sku,
    priceDisplay: item.priceDisplay,
    deliveryMode,
    note,
  });

  return (
    <div className="bg-clay p-6 md:p-7 space-y-5">
      <div>
        <p className="text-[14px] text-muted leading-relaxed">
          Select handover preference and open a pre-filled message in WhatsApp
          for extra daylight photos or reservation.
        </p>
      </div>

      <div className="flex items-center gap-6 text-[14px]">
        <button
          type="button"
          onClick={() => setDeliveryMode("delivery")}
          className={`cursor-pointer pb-1 transition-colors ${
            deliveryMode === "delivery"
              ? "text-ink border-b border-ink"
              : "text-subtle hover:text-ink"
          }`}
        >
          Delivery
        </button>
        <button
          type="button"
          onClick={() => setDeliveryMode("pickup")}
          className={`cursor-pointer pb-1 transition-colors ${
            deliveryMode === "pickup"
              ? "text-ink border-b border-ink"
              : "text-subtle hover:text-ink"
          }`}
        >
          Showroom pickup
        </button>
      </div>

      <div>
        <label htmlFor="item-note" className="sr-only">
          Optional note
        </label>
        <textarea
          id="item-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional note (quantity, finish, or city)..."
          className="w-full bg-card px-3.5 py-2.5 text-[14px] text-ink placeholder:text-subtle focus:outline-none resize-none"
        />
      </div>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full block text-center bg-ink text-card py-3.5 px-6 text-[14px] tracking-[0.04em] hover:bg-terracotta transition-colors"
      >
        Enquire on WhatsApp
      </a>
    </div>
  );
}
