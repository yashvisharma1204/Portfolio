import React, { useCallback, useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';

const URL = 'https://extraordinary-axolotl-c63e93.netlify.app/';

// Preview box size, and the virtual desktop width the site is rendered at.
const BOX_W = 448;
const BOX_H = 280;
const SITE_W = 1100;
const SCALE = BOX_W / SITE_W;

// Small animated knowledge graph: nodes light up in turn, edges draw between
// them, and a signal travels along a path through the graph.
const NODES = [
    [3, 9],
    [11, 3],
    [11, 15],
    [19, 9],
    [27, 4],
    [27, 14],
];
const EDGES = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [1, 2],
    [3, 4],
    [3, 5],
];
// One color per node: violet, sky, pink, amber, cyan, rose.
const NODE_COLORS = ['#8b5cf6', '#0ea5e9', '#ec4899', '#f59e0b', '#06b6d4', '#f43f5e'];
const SIGNAL_PATH = 'M3 9 L11 3 L19 9 L27 14 L19 9 L11 15 L3 9';

const GraphGlyph = ({ animate }) => {
    const gradId = `kg-grad-${useId().replace(/:/g, '')}`;
    return (
    <svg viewBox="0 0 30 18" className="kg-glyph" aria-hidden="true">
        <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="30" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#8b5cf6" />
                <stop offset="0.35" stopColor="#0ea5e9" />
                <stop offset="0.7" stopColor="#ec4899" />
                <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
        </defs>
        {EDGES.map(([a, b], i) => (
            <line
                key={`e${i}`}
                x1={NODES[a][0]}
                y1={NODES[a][1]}
                x2={NODES[b][0]}
                y2={NODES[b][1]}
                className="kg-edge"
                stroke={`url(#${gradId})`}
                style={{ animationDelay: `${i * 0.25}s` }}
            />
        ))}
        {NODES.map(([x, y], i) => (
            <circle
                key={`n${i}`}
                cx={x}
                cy={y}
                r={i === 3 ? 2.3 : 1.8}
                className="kg-node"
                style={{ fill: NODE_COLORS[i], color: NODE_COLORS[i], animationDelay: `${i * 0.3}s` }}
            />
        ))}
        {animate ? (
            <circle r="1.1" className="kg-signal">
                <animateMotion dur="3.2s" repeatCount="indefinite" path={SIGNAL_PATH} />
            </circle>
        ) : null}
    </svg>
    );
};

// "Research Agent" link. Hovering or focusing it shows a live, scaled-down
// preview of the site. The preview is rendered into <body> through a portal so
// page-level CSS zoom can't distort it (Safari and Chrome handle zoom on
// transformed iframes differently). The iframe only loads on first hover.
const ResearchAgentLink = () => {
    const reduce = useReducedMotion();
    const [armed, setArmed] = useState(false);
    const [pos, setPos] = useState(null);
    const [anchor, setAnchor] = useState(null);

    const show = useCallback((e) => {
        setArmed(true);
        setAnchor(e.currentTarget);
    }, []);
    const hide = useCallback(() => setAnchor(null), []);

    // Place the preview under the link, kept inside the viewport.
    useEffect(() => {
        if (!anchor) {
            setPos(null);
            return undefined;
        }
        const place = () => {
            const r = anchor.getBoundingClientRect();
            const w = BOX_W + 2;
            const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
            setPos({ left, top: r.bottom + 10 });
        };
        place();
        window.addEventListener('scroll', place, { passive: true });
        window.addEventListener('resize', place);
        return () => {
            window.removeEventListener('scroll', place);
            window.removeEventListener('resize', place);
        };
    }, [anchor]);

    const preview = armed
        ? createPortal(
              <div
                  aria-hidden="true"
                  className="pointer-events-none fixed z-50 hidden overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-[opacity,transform] duration-200 md:block dark:border-neutral-700 dark:bg-neutral-900"
                  style={{
                      width: BOX_W + 2,
                      left: pos ? pos.left : -9999,
                      top: pos ? pos.top : 0,
                      opacity: pos ? 1 : 0,
                      transform: pos ? 'translateY(0)' : 'translateY(4px)',
                  }}
              >
                  <div className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-2 font-mono dark:border-neutral-800">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="h-2 w-2 rounded-full bg-yellow-400" />
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      <span className="ml-2 truncate text-[11px] text-gray-500 dark:text-neutral-400">
                          extraordinary-axolotl-c63e93.netlify.app
                      </span>
                  </div>
                  <div className="relative overflow-hidden" style={{ width: BOX_W, height: BOX_H }}>
                      <iframe
                          src={URL}
                          title="Research Agent preview"
                          tabIndex={-1}
                          sandbox="allow-scripts allow-same-origin"
                          className="absolute left-0 top-0"
                          style={{
                              width: SITE_W,
                              height: BOX_H / SCALE,
                              transform: `scale(${SCALE})`,
                              transformOrigin: '0 0',
                              border: 0,
                          }}
                      />
                  </div>
              </div>,
              document.body
          )
        : null;

    return (
        <span
            className="inline-block"
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={hide}
        >
            <a href={URL} target="_blank" rel="noreferrer" className="agent-link">
                <GraphGlyph animate={!reduce} />
                Research Agent
            </a>
            {preview}
        </span>
    );
};

export default ResearchAgentLink;
