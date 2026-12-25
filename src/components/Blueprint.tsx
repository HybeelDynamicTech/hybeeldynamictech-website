import { useId } from "react";

// Compact vector schematics for concept work. A supplied screenshot takes priority.
export function Blueprint({ kind }: { kind: string }) {
  const id = useId();
  const n = (count: number) => Array.from({ length: count }, (_, i) => i);
  const ink = "#0b1630";
  return (
    <svg className="schematic" aria-hidden viewBox="0 0 360 202">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor={ink} />
        </linearGradient>
        <pattern
          id={id + "g"}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r=".9" fill="white" opacity=".32" />
        </pattern>
      </defs>
      <rect width="360" height="202" fill={"url(#" + id + ")"} />
      <rect width="360" height="202" fill={"url(#" + id + "g)"} />
      <g
        fill={ink}
        stroke="white"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {kind === "routing" ? (
          <>
            {n(3).map((i) => (
              <g key={i} transform={"translate(0 " + (i * 56 - 56) + ")"}>
                <path
                  d={
                    "M83 101 H99 Q110 101 110 " +
                    (101 + (1 - i) * 14) +
                    " V" +
                    (101 + (1 - i) * 42) +
                    " Q110 " +
                    (101 + (1 - i) * 56) +
                    " 124 " +
                    (101 + (1 - i) * 56) +
                    " H144"
                  }
                  fill="none"
                />
                <rect x="44" y="85" width="40" height="32" rx="7" />
                <path d="M53 95l11 9 11-9m-22 0h22v13H53Z" />
              </g>
            ))}
            <path d="M210 101H277" />
            <rect x="145" y="66" width="70" height="70" rx="18" />
            <path
              d="M180 77Q180 101 203 101Q180 101 180 125Q180 101 157 101Q180 101 180 77"
              fill="currentColor"
            />
            <rect x="274" y="78" width="45" height="46" rx="10" />
            <path
              d="M285 101l8 8 14-16"
              strokeWidth="4"
              stroke="currentColor"
            />
          </>
        ) : kind === "shop" ? (
          <>
            {[-1, 1].map((x, i) => (
              <g
                key={i}
                transform={
                  "translate(" + (180 + x * 58) + " 107) rotate(" + x * 10 + ")"
                }
              >
                <rect
                  x="-54"
                  y="-85"
                  width="108"
                  height="178"
                  rx="16"
                  fill={i ? ink : "#fff"}
                />
                <rect
                  x="-44"
                  y="-70"
                  width="88"
                  height="87"
                  rx="9"
                  fill={i ? "#fbe3ca" : "#b1dfd9"}
                />
                <path
                  d="M-9-56Q0-38 9-56L30-46 24-29 16-32V0H-16V-32L-24-29-30-46Z"
                  fill={i ? "#f57a43" : ink}
                />
                <path
                  d="M-40 31H16M-40 40H-8"
                  stroke={i ? "white" : ink}
                  strokeWidth="4"
                />
                <rect
                  x="-41"
                  y="54"
                  width="82"
                  height="19"
                  rx="8"
                  stroke="none"
                  fill={i ? "currentColor" : ink}
                />
              </g>
            ))}
          </>
        ) : kind === "portal" ? (
          <>
            <rect x="43" y="29" width="274" height="154" rx="10" />
            <path d="M43 50H317M103 50V183" opacity=".5" />
            {n(3).map((i) => (
              <circle key={i} cx={56 + 10 * i} cy="40" r="2" fill="white" />
            ))}
            {n(5).map((i) => (
              <path
                key={i}
                d={"M57 " + (70 + i * 17) + "h30"}
                strokeWidth="5"
                opacity={i ? 0.3 : 1}
              />
            ))}
            {n(3).map((i) => (
              <rect
                key={i}
                x={120 + i * 61}
                y="64"
                width="54"
                height="25"
                rx="4"
                fill="currentColor"
                opacity={1 - i * 0.25}
              />
            ))}
            <path
              d="M120 156L147 126 171 133 198 115 221 123 248 99 269 109 295 94V163H120Z"
              fill={"url(#" + id + ")"}
            />
          </>
        ) : kind === "film" ? (
          <>
            {[-1, 0, 1].map((i) => (
              <g
                key={i}
                transform={
                  "translate(" + (180 + i * 89) + " 99) rotate(" + i * 11 + ")"
                }
              >
                <rect x="-38" y="-70" width="76" height="140" rx="10" />
                {n(9).map((j) => (
                  <ellipse
                    key={j}
                    rx={30 - j * 2}
                    ry="34"
                    cy={j * 4 - 21}
                    stroke={j % 2 ? "white" : "currentColor"}
                    transform={"rotate(" + (j * 10 + i * 36) + ")"}
                  />
                ))}
                <path d="M-7-14L13 0-7 14Z" fill="white" />
                <path d="M-24 56H24" />
              </g>
            ))}
          </>
        ) : kind === "funnel" ? (
          <>
            {n(4).map((i) => (
              <g key={i} transform={"translate(180 " + (43 + i * 38) + ")"}>
                <path
                  d={
                    "M-" +
                    (110 - i * 23) +
                    " 0l20 28h" +
                    (180 - i * 46) +
                    "l20-28Z"
                  }
                  fill={i % 2 ? "currentColor" : ink}
                />
                <ellipse
                  rx={110 - i * 23}
                  ry={19 - i * 3}
                  fill={i % 2 ? ink : "currentColor"}
                />
              </g>
            ))}
          </>
        ) : (
          <>
            <rect x="40" y="29" width="153" height="144" rx="10" />
            {n(4).map((i) => (
              <path
                key={i}
                d="M116 101Q64 83 76 59Q113 49 116 101"
                transform={"rotate(" + 90 * i + " 116 101)"}
                fill={i % 2 ? "white" : "currentColor"}
              />
            ))}
            {["#fff", "currentColor", ink].map((c, i) => (
              <rect
                key={c}
                x="204"
                y={29 + i * 50}
                width="116"
                height="44"
                rx="8"
                fill={c}
              />
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
