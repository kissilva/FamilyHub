"use client";

import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#1F2A24]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic text-[#3E6B5C]">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export function SimpleMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="space-y-2 text-sm leading-relaxed text-[#36423B]">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith("### ")) {
          return (
            <h4
              key={idx}
              className="text-sm font-bold text-[#1F2A24] pt-2 border-b border-[#EFECE6] pb-1"
            >
              {line.slice(4)}
            </h4>
          );
        }

        if (line.startsWith("## ")) {
          return (
            <h3 key={idx} className="text-base font-bold text-[#1F2A24] pt-2">
              {line.slice(3)}
            </h3>
          );
        }

        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3E6B5C] shrink-0" />
              <p className="flex-1">{renderInline(line.slice(2))}</p>
            </div>
          );
        }

        const numbered = line.match(/^(\d+)\.\s+(.*)$/);
        if (numbered) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-xs font-bold text-[#3E6B5C] bg-[#EAF2EF] w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                {numbered[1]}
              </span>
              <p className="flex-1">{renderInline(numbered[2])}</p>
            </div>
          );
        }

        return <p key={idx}>{renderInline(line)}</p>;
      })}
    </div>
  );
}
