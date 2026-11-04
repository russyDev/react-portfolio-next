import React, { FC, Fragment } from "react";
import Link from "next/link";

type Token =
  | { type: "text"; value: string }
  | { type: "link"; href: string; label: string }
  | { type: "strong"; value: string }
  | { type: "code"; value: string };

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
const inlinePattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

const tokenize = (text: string): Token[] => {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index ?? 0;

    if (index > lastIndex) {
      tokens.push({ type: "text", value: text.slice(lastIndex, index) });
    }

    if (match[1] !== undefined) {
      tokens.push({ type: "link", href: match[2], label: match[1] });
    } else if (match[3] !== undefined) {
      tokens.push({ type: "strong", value: match[3] });
    } else {
      tokens.push({ type: "code", value: match[4] });
    }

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
    {tokenize(text).map((token, index) => {
      if (token.type === "link") {
        return (
          <Link key={index} href={token.href} className="service-detail-inline-link">
            {token.label}
          </Link>
        );
      }
      if (token.type === "strong") {
        return <strong key={index}>{token.value}</strong>;
      }
      if (token.type === "code") {
        return (
          <code key={index} className="rich-inline-code">
            {token.value}
          </code>
        );
      }
      return <Fragment key={index}>{token.value}</Fragment>;
    })}
  </>
);

export const stripMarkup = (text: string) =>
  text
    .replace(linkPattern, (_match, label: string) => label)
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
