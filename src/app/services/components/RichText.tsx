import React, { FC, Fragment } from "react";
import Link from "next/link";

type Token =
  | { type: "text"; value: string }
  | { type: "link"; href: string; label: string };

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

const tokenize = (text: string): Token[] => {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(linkPattern)) {
    const index = match.index ?? 0;

    if (index > lastIndex) {
      tokens.push({ type: "text", value: text.slice(lastIndex, index) });
    }

    tokens.push({ type: "link", href: match[2], label: match[1] });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: "text", value: text.slice(lastIndex) });
  }

  return tokens;
};

type Props = {
  text: string;
};

export const RichText: FC<Props> = ({ text }) => (
  <>
    {tokenize(text).map((token, index) =>
      token.type === "link" ? (
        <Link key={index} href={token.href} className="service-detail-inline-link">
          {token.label}
        </Link>
      ) : (
        <Fragment key={index}>{token.value}</Fragment>
      ),
    )}
  </>
);

export const stripMarkup = (text: string) =>
  text.replace(linkPattern, (_match, label: string) => label);
