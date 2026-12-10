import { useState } from 'react';
import type { SchematicData } from '../data/types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

interface ArchitectureSchematicProps {
  schematic: SchematicData;
}

interface NodePos {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface LinkPath {
  d: string;
  from: number;
  to: number;
}

export function ArchitectureSchematic({ schematic }: ArchitectureSchematicProps) {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const isDark = theme === 'dark';
  const nodes = schematic.nodes;
  const activeNode = nodes[activeIndex] || nodes[0];
  const count = nodes.length;
  const width = 760;
  const height = count === 5 ? 250 : 210;

  let positions: NodePos[];
  let links: LinkPath[];

  if (count === 5) {
    positions = [
      { x: 24, y: 24, w: 214, h: 74 },
      { x: 273, y: 24, w: 214, h: 74 },
      { x: 522, y: 24, w: 214, h: 74 },
      { x: 500, y: 146, w: 224, h: 74 },
      { x: 140, y: 146, w: 240, h: 74 },
    ];
    links = [
      { d: 'M 238 61 L 273 61', from: 0, to: 1 },
      { d: 'M 487 61 L 522 61', from: 1, to: 2 },
      { d: 'M 629 98 L 629 146', from: 2, to: 3 },
      { d: 'M 500 183 L 380 183', from: 3, to: 4 },
    ];
  } else {
    positions = [
      { x: 32, y: 20, w: 310, h: 68 },
      { x: 418, y: 20, w: 310, h: 68 },
      { x: 418, y: 122, w: 310, h: 68 },
      { x: 32, y: 122, w: 310, h: 68 },
    ];
    links = [
      { d: 'M 342 54 L 418 54', from: 0, to: 1 },
      { d: 'M 573 88 L 573 122', from: 1, to: 2 },
      { d: 'M 418 156 L 342 156', from: 2, to: 3 },
    ];
  }

  const gridStroke = isDark ? 'rgba(132, 152, 174, 0.2)' : '#DDD5C7';
  const inactiveConnStroke = isDark ? 'rgba(132, 152, 174, 0.5)' : '#B8B0A2';
  const activeConnStroke = isDark ? '#FF876C' : '#C93B1E';

  return (
    <section
      aria-label={t.article.schematicEyebrow}
      className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col"
    >
      <div className="h-1 w-full bg-[var(--accent-teal)]" aria-hidden="true" />
      <div className="p-5 md:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-hairline)] pb-3">
          <div>
            <span className="font-mono text-mono-sm block text-[var(--accent-teal)]">
              {t.article.schematicEyebrow}
            </span>
            <h3 className="font-headline text-headline-md mt-1 text-[var(--ink-primary)]">
              {schematic.title[locale]}
            </h3>
          </div>
          <span className="font-label text-label-sm text-[var(--ink-muted)]">
            {t.article.schematicHint}
          </span>
        </div>

        {/* Interactive SVG Flow Diagram */}
        <div className="rounded border border-[var(--rule-hairline)] bg-[var(--surface-subtle)] p-2 overflow-x-auto">
          <svg
            className="w-full min-w-[540px] h-auto block"
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={schematic.title[locale]}
          >
            {[38, 114, 190, 266, 342, 418, 494, 570, 646, 722].map((gx) => (
              <line
                key={gx}
                x1={gx}
                y1={12}
                x2={gx}
                y2={height - 12}
                stroke={gridStroke}
                strokeWidth={0.75}
                strokeDasharray="2 6"
              />
            ))}

            {links.map((lnk, idx) => {
              const active = activeIndex === lnk.from || activeIndex === lnk.to;
              return (
                <path
                  key={idx}
                  d={lnk.d}
                  fill="none"
                  stroke={active ? activeConnStroke : inactiveConnStroke}
                  strokeWidth={active ? 2.5 : 1.5}
                  strokeDasharray={active ? undefined : '4 4'}
                />
              );
            })}

            {nodes.map((node, idx) => {
              const pos = positions[idx];
              const isActive = idx === activeIndex;
              const boxFill = isActive
                ? isDark
                  ? '#151F2B'
                  : '#FFFFFF'
                : isDark
                ? '#0D141C'
                : '#FAF6EE';
              const boxStroke = isActive
                ? isDark
                  ? '#FF876C'
                  : '#C93B1E'
                : isDark
                ? 'rgba(132, 152, 174, 0.45)'
                : '#D0C6B6';
              const kindFill = isActive
                ? isDark
                  ? '#FF876C'
                  : '#C93B1E'
                : isDark
                ? '#5CD6C8'
                : '#164A7A';
              const labelFill = isDark ? '#F4F0E6' : '#14191F';

              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  aria-label={`${t.article.stagePrefix} 0${idx + 1}: ${node.shortTitle[locale]}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={pos.w}
                    height={pos.h}
                    rx={8}
                    fill={boxFill}
                    stroke={boxStroke}
                    strokeWidth={isActive ? 2.25 : 1.25}
                  />
                  <text
                    x={pos.x + 14}
                    y={pos.y + 24}
                    fill={kindFill}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600 }}
                  >
                    {`0${idx + 1} · ${node.kind[locale]}`}
                  </text>
                  <text
                    x={pos.x + 14}
                    y={pos.y + 50}
                    fill={labelFill}
                    style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500 }}
                  >
                    {node.shortTitle[locale]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Stage Readout */}
        <div className="rounded border border-[var(--rule-hairline)] bg-[var(--surface-subtle)] p-4 flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
            {`${t.article.stagePrefix} 0${activeIndex + 1} (${activeNode.kind[locale]})`}
          </span>
          <h4 className="font-title text-title-lg text-[var(--ink-primary)]">
            {activeNode.title[locale]}
          </h4>
          <p className="font-body text-body-md text-[var(--ink-muted)]">
            {activeNode.detail[locale]}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {activeNode.practices.map((practice, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full font-mono text-mono-sm text-[var(--accent-teal)]"
                style={{ backgroundColor: 'var(--accent-teal-soft)' }}
              >
                {practice[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
