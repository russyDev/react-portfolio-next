"use client";
import React, { FC, useState } from "react";
import Link from "next/link";

type Item = {
  slug: string;
  title: string;
  category: string;
};

const topics: { id: string; label: string; categories?: string[] }[] = [
  { id: "all", label: "All" },
  { id: "php", label: "PHP & Laravel", categories: ["PHP", "Laravel"] },
  { id: "wp", label: "WordPress", categories: ["WordPress", "WooCommerce"] },
  { id: "hire", label: "Hiring", categories: ["Hiring"] },
];

export const PostFilter: FC<{ items: Item[] }> = ({ items }) => {
  const [active, setActive] = useState(topics[0]);
  const shown = items.filter((item) => !active.categories || active.categories.includes(item.category));

  return (
    <>
      <div className="chips" role="group" aria-label="Filter by topic">
        {topics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className={topic.id === active.id ? "chip on" : "chip"}
            aria-pressed={topic.id === active.id}
            onClick={() => setActive(topic)}
          >
            {topic.label}
          </button>
        ))}
      </div>
      <div className="rows">
        {shown.map((item) => (
          <Link key={item.slug} href={`/blog/${item.slug}`} className="rowl rowl-in">
            <span className="t">{item.title}</span>
            <span className="meta">{item.category}</span>
          </Link>
        ))}
      </div>
    </>
  );
};
