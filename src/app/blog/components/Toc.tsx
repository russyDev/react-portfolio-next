"use client";
import React, { FC, useEffect, useState } from "react";

type Item = {
  id: string;
  text: string;
};

export const Toc: FC<{ items: Item[] }> = ({ items }) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );

    items.forEach((item) => {
      const heading = document.getElementById(item.id);
      if (heading) observer.observe(heading);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label="On this page">
      <span className="lab">On this page</span>
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={item.id === active ? "on" : undefined}>
          {item.text.replace(/^\d+\.\s*/, "")}
        </a>
      ))}
    </nav>
  );
};
