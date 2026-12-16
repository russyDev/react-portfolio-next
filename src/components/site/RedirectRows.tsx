import React, { FC } from "react";

const redirects = [
  { from: "/?p=1482", to: "/blog/woo-speed" },
  { from: "/category/php/page/2", to: "/blog/php?page=2" },
  { from: "/feed", to: "/rss.xml" },
];

export const RedirectRows: FC<{ detailed?: boolean }> = ({ detailed }) => (
  <div className="mono redirects" aria-hidden={detailed ? undefined : true}>
    {redirects.map((row) => (
      <div key={row.from} className="redirect">
        <span>{row.from}</span>
        <svg width="34" height="10" viewBox="0 0 34 10" aria-hidden="true">
          <path className="flow" d="M0 5H30" stroke="#86868B" strokeWidth="1.5" />
          <path d="M27 1l4 4-4 4" fill="none" stroke="#86868B" strokeWidth="1.5" />
        </svg>
        <span className="to">{row.to}</span>
        {detailed && <em>301</em>}
      </div>
    ))}
    {detailed && (
      <div className="redirect">
        <span>/about-us</span>
        <svg width="34" height="10" viewBox="0 0 34 10" aria-hidden="true">
          <path d="M0 5H34" stroke="#E8E8ED" strokeWidth="1.5" />
        </svg>
        <span className="same">/about-us</span>
        <em>keep</em>
      </div>
    )}
  </div>
);
