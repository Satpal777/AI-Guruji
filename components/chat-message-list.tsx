import React from "react";

export type Message = {
  id: string;
  role: "user" | "ai";
  content: string;
};

type MessageBlock =
  | { code: string; language?: string; type: "code" }
  | { text: string; type: "heading" }
  | { items: string[]; type: "ordered-list" }
  | { items: string[]; type: "unordered-list" }
  | { text: string; type: "paragraph" };

const orderedListPattern = /^(\d+)\.\s+(.+)$/;
const looseNumberPattern = /^(\d+)$/;
const unorderedListPattern = /^[-*]\s+(.+)$/;

function normalizeMessageText(content: string) {
  return content
    .replace(/\r\n/g, "\n")
    .replace(/\s+(\d+)\.\s+(?=(?:\*\*)?[\p{L}\p{N}])/gu, "\n$1. ")
    .replace(/\s+([-*])\s+(?=(?:\*\*)?[\p{L}\p{N}])/gu, "\n$1 ");
}

function toMessageBlocks(content: string): MessageBlock[] {
  const lines = normalizeMessageText(content)
    .split("\n")
    .map((line) => line.trimEnd());
  const blocks: MessageBlock[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();

    if (!line) continue;

    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || undefined;
      const codeLines: string[] = [];

      while (index + 1 < lines.length) {
        index += 1;
        if (lines[index].trim().startsWith("```")) break;
        codeLines.push(lines[index]);
      }

      blocks.push({
        type: "code",
        language,
        code: codeLines.join("\n").trim(),
      });
      continue;
    }

    const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
    const orderedMatch = line.match(orderedListPattern);
    const looseNumberMatch = line.match(looseNumberPattern);
    const unorderedMatch = line.match(unorderedListPattern);

    if (headingMatch) {
      blocks.push({ type: "heading", text: headingMatch[1].replace(/:$/, "") });
      continue;
    }

    if (orderedMatch) {
      const items = [orderedMatch[2]];

      while (index + 1 < lines.length) {
        const nextMatch = lines[index + 1].trim().match(orderedListPattern);
        if (!nextMatch) break;
        items.push(nextMatch[2]);
        index += 1;
      }

      blocks.push({ type: "ordered-list", items });
      continue;
    }

    if (looseNumberMatch && index + 1 < lines.length) {
      const items: string[] = [];

      while (index < lines.length) {
        const numberMatch = lines[index].trim().match(looseNumberPattern);
        const nextLine = lines[index + 1]?.trim();

        if (!numberMatch || !nextLine) break;

        items.push(nextLine);
        index += 2;

        if (!lines[index]?.trim().match(looseNumberPattern)) {
          index -= 1;
          break;
        }
      }

      if (items.length > 0) {
        blocks.push({ type: "ordered-list", items });
        continue;
      }
    }

    if (unorderedMatch) {
      const items = [unorderedMatch[1]];

      while (index + 1 < lines.length) {
        const nextMatch = lines[index + 1].trim().match(unorderedListPattern);
        if (!nextMatch) break;
        items.push(nextMatch[1]);
        index += 1;
      }

      blocks.push({ type: "unordered-list", items });
      continue;
    }

    blocks.push({ type: "paragraph", text: line });
  }

  return blocks;
}

function renderInlineText(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong className="font-extrabold text-foreground" key={`${part}-${index}`}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          className="rounded-md border border-border bg-white px-1.5 py-0.5 text-[0.92em] font-bold text-navy"
          key={`${part}-${index}`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>;
  });
}

function FormattedAiMessage({ content }: { content: string }) {
  const blocks = toMessageBlocks(content);

  return (
    <div className="space-y-4">
      {blocks.map((block, blockIndex) => {
        if (block.type === "heading") {
          return (
            <h3
              className="pt-1 text-base font-extrabold leading-snug text-foreground"
              key={`${block.type}-${blockIndex}`}
            >
              {renderInlineText(block.text)}
            </h3>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p className="text-pretty" key={`${block.type}-${blockIndex}`}>
              {renderInlineText(block.text)}
            </p>
          );
        }

        if (block.type === "code") {
          return (
            <div
              className="overflow-hidden rounded-xl border border-border bg-navy text-white"
              key={`${block.type}-${blockIndex}`}
            >
              {block.language ? (
                <div className="border-b border-white/10 px-4 py-2 text-xs font-bold text-white/65">
                  {block.language}
                </div>
              ) : null}
              <pre className="overflow-x-auto p-4 text-xs leading-6">
                <code>{block.code}</code>
              </pre>
            </div>
          );
        }

        if (block.type === "ordered-list") {
          return (
            <ol className="space-y-3" key={`${block.type}-${blockIndex}`}>
              {block.items.map((item, itemIndex) => (
                <li
                  className="grid grid-cols-[1.75rem_1fr] gap-3"
                  key={`${item}-${itemIndex}`}
                >
                  <span className="mt-0.5 flex size-7 items-center justify-center rounded-full bg-accent/15 text-xs font-black text-accent-strong">
                    {itemIndex + 1}
                  </span>
                  <span>{renderInlineText(item)}</span>
                </li>
              ))}
            </ol>
          );
        }

        return (
          <ul className="space-y-3" key={`${block.type}-${blockIndex}`}>
            {block.items.map((item, itemIndex) => (
              <li
                className="grid grid-cols-[0.75rem_1fr] gap-3"
                key={`${item}-${itemIndex}`}
              >
                <span className="mt-2 size-2 rounded-full bg-accent" />
                <span>{renderInlineText(item)}</span>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

export default function ChatMessageList({ messages }: { messages: Message[] }) {
  if (messages.length === 0) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
          <span className="text-xl font-black" aria-hidden="true">
            AI
          </span>
        </div>
        <h2 className="mb-2 text-2xl font-bold text-foreground">
          Welcome to AI Guruji
        </h2>
        <p className="max-w-md text-muted">
          Start a conversation by typing a message below. Ask for guidance,
          draft content, or plan your next move.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`chat-message max-w-[85%] px-5 py-4 text-sm font-medium leading-relaxed ${
              message.role === "user"
                ? "rounded-2xl rounded-tr-sm bg-navy font-semibold text-white"
                : "rounded-2xl rounded-tl-sm border border-border bg-surface-soft text-foreground"
            }`}
          >
            {message.role === "ai" ? (
              <FormattedAiMessage content={message.content} />
            ) : (
              message.content
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
