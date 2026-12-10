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

  const cardSurface = isDark
    ? 'bg-inverse-surface border-outline/60'
    : 'bg-surface-container-lowest border-outline-variant';

  const gridStroke = isDark ? 'rgba(143, 112, 106, 0.28)' : '#E3BEB7';
  const inactiveConnStroke = isDark ? 'rgba(143, 112, 106, 0.6)' : '#C8ABA3';
  const activeConnStroke = isDark ? '#FF8A73' : '#B22309';

  return (
    <section
      aria-label={t.article.schematicEyebrow}
      className={`rounded-md border p-5 md:p-6 flex flex-col gap-4 ${cardSurface}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3 border-outline-variant dark:border-outline/40">
        <div>
          <span
            className={`font-mono text-mono-sm block ${
              isDark ? 'text-inverse-primary' : 'text-tertiary'
            }`}
          >
            {t.article.schematicEyebrow}
          </span>
          <h3
            className={`font-headline text-headline-md mt-1 ${
              isDark ? 'text-inverse-on-surface' : 'text-on-surface'
            }`}
          >
            {schematic.title[locale]}
          </h3>
        </div>
        <span
          className={`font-label text-label-sm ${
            isDark ? 'text-inverse-on-surface/75' : 'text-on-surface-variant'
          }`}
        >
          {t.article.schematicHint}
        </span>
      </div>

      {/* Interactive SVG Flow Diagram */}
      <div
        className={`rounded border p-2 overflow-x-auto ${
          isDark
            ? 'bg-inverse-surface-elevated border-outline/40'
            : 'bg-surface-container-low/60 border-outline-variant'
        }`}
      >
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
                ? '#20232B'
                : '#FFFFFF'
              : isDark
              ? '#181A20'
              : '#FFF8F6';
            const boxStroke = isActive
              ? isDark
                ? '#FF8A73'
                : '#B22309'
              : isDark
              ? 'rgba(143, 112, 106, 0.65)'
              : '#DEC0B8';
            const kindFill = isActive
              ? isDark
                ? '#FF8A73'
                : '#B22309'
              : isDark
              ? '#99EFE5'
              : '#006192';
            const labelFill = isDark ? '#FFF8F6' : '#181A20';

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
                  style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 400 }}
                >
                  {node.shortTitle[locale]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Stage Readout */}
      <div
        className={`rounded border p-4 flex flex-col gap-2 ${
          isDark
            ? 'bg-inverse-surface-elevated border-outline/50'
            : 'bg-surface-container-low border-outline-variant'
        }`}
      >
        <span
          className={`font-mono text-mono-sm ${
            isDark ? 'text-secondary-container' : 'text-primary'
          }`}
        >
          {`${t.article.stagePrefix} 0${activeIndex + 1} (${activeNode.kind[locale]})`}
        </span>
        <h4
          className={`font-title text-title-lg ${
            isDark ? 'text-inverse-on-surface' : 'text-on-surface'
          }`}
        >
          {activeNode.title[locale]}
        </h4>
        <p
          className={`font-body text-body-md ${
            isDark ? 'text-inverse-on-surface/85' : 'text-on-surface-variant'
          }`}
        >
          {activeNode.detail[locale]}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {activeNode.practices.map((practice, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-0.5 rounded-full font-mono text-mono-sm ${
                isDark
                  ? 'bg-secondary/90 text-on-secondary'
                  : 'bg-secondary-container text-on-secondary-container'
              }`}
            >
              {practice[locale]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
