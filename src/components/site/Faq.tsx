import React, { FC } from "react";
import { RichText } from "@/app/services/components/RichText";

type Props = {
  items: { question: string; answer: string }[];
};

export const Faq: FC<Props> = ({ items }) => (
  <div className="faq">
    {items.map((item, index) => (
      <details key={item.question} className="q" open={index === 0}>
        <summary>
          {item.question}
          <span className="pm" aria-hidden="true">+</span>
        </summary>
        <p>
          <RichText text={item.answer} />
        </p>
      </details>
    ))}
  </div>
);
