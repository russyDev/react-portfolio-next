"use client";
import React, { CSSProperties, FC, useState } from "react";
import Link from "next/link";
import { serviceCards, serviceFilters } from "../serviceCards";

export const ServicesGrid: FC = () => {
  const [category, setCategory] = useState<(typeof serviceFilters)[number]["id"]>("all");
  const shown = serviceCards.filter((card) => category === "all" || card.category === category);

  return (
    <div className="ww stack" style={{ paddingTop: 60, paddingBottom: 120, gap: 36 }}>
      <div className="chips rise r4" role="group" aria-label="Filter services" style={{ justifyContent: "center" }}>
        {serviceFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={filter.id === category ? "chip on" : "chip"}
            aria-pressed={filter.id === category}
            onClick={() => setCategory(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))" } as CSSProperties}
      >
        {shown.map((card) => (
          <Link
            key={card.title}
            href={card.slug ? `/services/${card.slug}` : "/contact"}
            className={`tile tile-service${card.category === "ai" ? " dk" : ""}`}
          >
            <span className="lab">{card.tag}</span>
            <h2 className="d3">{card.title}</h2>
            <p className="copy">{card.text}</p>
            <span className="chev">
              {card.slug ? "Learn more" : "Discuss your idea"} <span className="ar" aria-hidden="true">›</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
