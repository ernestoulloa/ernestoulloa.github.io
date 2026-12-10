import React from 'react';

interface MarkdownContentProps {
  markdown: string;
}

function renderInline(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={keyIdx++} className="font-semibold text-on-surface dark:text-inverse-on-surface">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={keyIdx++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={keyIdx++}
          className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container-low text-primary dark:bg-inverse-surface-elevated dark:text-inverse-primary"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        tokens.push(
          <a
            key={keyIdx++}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-tertiary dark:text-inverse-primary underline underline-offset-2 hover:opacity-80"
          >
            {label}
          </a>
        );
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

export function MarkdownContent({ markdown }: MarkdownContentProps) {
  if (!markdown.trim()) return null;

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let keyIdx = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={keyIdx++}
          className="bg-inverse-surface text-inverse-on-surface rounded-md border border-outline/60 p-5 font-mono text-mono-sm overflow-x-auto leading-relaxed"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={keyIdx++}
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface dark:text-inverse-on-surface pt-2"
        >
          {renderInline(line.slice(3).trim())}
        </h2>
      );
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={keyIdx++}
          className="font-headline text-headline-md text-on-surface dark:text-inverse-on-surface pt-1"
        >
          {renderInline(line.slice(4).trim())}
        </h3>
      );
      i += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2).trim());
        i += 1;
      }
      blocks.push(
        <blockquote
          key={keyIdx++}
          className="p-5 rounded-md bg-surface-container-low dark:bg-inverse-surface-elevated border border-outline-variant dark:border-outline/60 text-body-lg text-on-surface dark:text-inverse-on-surface"
        >
          {renderInline(quoteLines.join(' '))}
        </blockquote>
      );
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2).trim());
        i += 1;
      }
      blocks.push(
        <ul
          key={keyIdx++}
          className="list-disc pl-6 flex flex-col gap-2 text-body-lg text-on-surface-variant dark:text-inverse-on-surface/85"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !lines[i].startsWith('- ') &&
      !lines[i].startsWith('> ') &&
      !lines[i].startsWith('```')
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p
        key={keyIdx++}
        className="font-body text-body-lg text-on-surface-variant dark:text-inverse-on-surface/85 text-pretty"
      >
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return <div className="flex flex-col gap-4">{blocks}</div>;
}
