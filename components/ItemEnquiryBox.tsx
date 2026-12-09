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
    deliveryMode,
    note,
  });

  return (
    <div className="handover">
      <p className="form-note">
        Select handover preference and open a pre-filled message in WhatsApp
        for extra daylight photos or reservation.
      </p>
      <span className="handover__label">Handover</span>
      <div className="toggle" data-handover>
        <button
          type="button"
          className={deliveryMode === "delivery" ? "is-active" : ""}
          onClick={() => setDeliveryMode("delivery")}
        >
          Delivery
        </button>
        <button
          type="button"
          className={deliveryMode === "pickup" ? "is-active" : ""}
          onClick={() => setDeliveryMode("pickup")}
        >
          Showroom pickup
        </button>
      </div>
      <div className="field">
        <label htmlFor="item-note">Optional note</label>
        <input
          id="item-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Set of 4, clear lacquer, want a joinery video"
        />
      </div>
      <a
        className="btn btn--brass btn--lg"
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire on WhatsApp
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </div>
  );
}
