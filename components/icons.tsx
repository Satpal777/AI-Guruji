import React from "react";

export function GuruijiMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-9"
      fill="none"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect className="mark-bg" height="40" rx="20" width="40" />
      <path
        className="mark-thread"
        d="M12.5 21.2c0-5.1 3.35-8.4 8.2-8.4 2.2 0 4.1.66 5.56 1.93l-2.07 2.53a5.2 5.2 0 0 0-3.49-1.2c-2.76 0-4.55 1.96-4.55 5.08 0 3.18 1.83 5.2 4.86 5.2 1.16 0 2.19-.23 2.91-.68v-2.42h-3.66v-3.02h7.15v7.28c-1.58 1.22-3.75 1.98-6.43 1.98-5.11 0-8.48-3.18-8.48-8.28Z"
      />
      <circle className="mark-dot" cx="28.2" cy="12.8" r="2.2" />
    </svg>
  );
}

export function NeuralMap() {
  return (
    <svg
      aria-hidden="true"
      className="neural-map pointer-events-none absolute inset-x-0 top-0 h-48 w-full"
      fill="none"
      viewBox="0 0 640 190"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path className="neural-line neural-line-a" d="M34 94C116 26 182 20 232 78c47 55 108 62 183 4 57-44 119-37 190 22" />
      <path className="neural-line neural-line-b" d="M54 145c72-49 139-50 200-3 52 40 103 37 154-8 49-44 107-50 174-16" />
      <circle className="neural-node node-a" cx="92" cy="53" r="4" />
      <circle className="neural-node node-b" cx="232" cy="78" r="4" />
      <circle className="neural-node node-c" cx="414" cy="82" r="4" />
      <circle className="neural-node node-d" cx="554" cy="91" r="4" />
      <circle className="neural-node node-e" cx="254" cy="142" r="4" />
      <circle className="neural-node node-f" cx="408" cy="134" r="4" />
    </svg>
  );
}

export function CapabilityIcon({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      className="capability-icon mb-5 size-10"
      fill="none"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect className="icon-plate" height="40" rx="12" width="40" />
      {name === "learn" ? (
        <>
          <path className="icon-stroke" d="M12 14.5h10.5c3 0 5.5 2.5 5.5 5.5s-2.5 5.5-5.5 5.5H12" />
          <path className="icon-stroke" d="M15 10v20" />
          <path className="icon-stroke" d="M21.5 20H28" />
        </>
      ) : null}
      {name === "write" ? (
        <>
          <path className="icon-stroke" d="M12 27.5h16" />
          <path className="icon-stroke" d="m14.5 23 8.86-8.86a2.4 2.4 0 0 1 3.4 3.4L17.9 26.4l-4.4 1.1 1-4.5Z" />
          <path className="icon-stroke" d="m22.6 14.9 3.1 3.1" />
        </>
      ) : null}
      {name === "plan" ? (
        <>
          <path className="icon-stroke" d="M12.5 13.5h15v14h-15z" />
          <path className="icon-stroke" d="M16 11v5" />
          <path className="icon-stroke" d="M24 11v5" />
          <path className="icon-stroke" d="M16 21h8" />
          <path className="icon-stroke" d="M16 25h5" />
        </>
      ) : null}
      {name === "think" ? (
        <>
          <path className="icon-stroke" d="M20 11.5c-4.35 0-7.5 2.85-7.5 6.8 0 2.53 1.36 4.6 3.48 5.79v4.41l4.22-3.35c4.25-.07 7.3-2.89 7.3-6.85 0-3.95-3.15-6.8-7.5-6.8Z" />
          <path className="icon-stroke" d="M16.6 18.8h.02M20 18.8h.02M23.4 18.8h.02" />
        </>
      ) : null}
    </svg>
  );
}

export function TileSignal() {
  return (
    <svg
      aria-hidden="true"
      className="tile-signal absolute right-4 top-4 size-12"
      fill="none"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path className="tile-signal-line" d="M10 30c7-12 16-12 23 0" />
      <path className="tile-signal-line" d="M17 21c5-7 11-7 16 0" />
      <circle className="tile-signal-dot" cx="34" cy="30" r="3" />
    </svg>
  );
}

export function BackgroundDrawings() {
  return (
    <svg
      aria-hidden="true"
      className="background-drawings pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1180px] w-full"
      fill="none"
      viewBox="0 0 1440 1180"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="drawing-line drawing-line-primary"
        d="M-36 226C96 122 236 94 384 142c141 46 233 23 344-71 99-84 219-76 360 25 116 84 249 93 399 28"
      />
      <path
        className="drawing-line drawing-line-accent"
        d="M1013 84c59 14 104 47 136 99 33 53 81 82 144 89"
      />
      <path
        className="drawing-line drawing-line-soft"
        d="M114 745c104-62 204-68 300-18 88 46 175 36 262-30"
      />
      <path
        className="drawing-line drawing-line-soft"
        d="M988 709c73-51 151-53 234-7 73 40 141 39 204-4"
      />
      <g className="drawing-card drawing-card-a">
        <rect height="118" rx="18" width="188" x="64" y="408" />
        <path d="M96 444h92M96 472h122M96 500h72" />
        <circle cx="214" cy="444" r="9" />
      </g>
      <g className="drawing-card drawing-card-b">
        <rect height="138" rx="20" width="214" x="1148" y="382" />
        <path d="M1186 424h110M1186 454h142M1186 484h82" />
        <path d="M1297 428l18 18 32-38" />
      </g>
      <g className="drawing-orbit drawing-orbit-a">
        <ellipse cx="182" cy="212" rx="72" ry="24" />
        <ellipse cx="182" cy="212" rx="72" ry="24" transform="rotate(58 182 212)" />
        <circle cx="245" cy="198" r="5" />
      </g>
      <g className="drawing-orbit drawing-orbit-b">
        <ellipse cx="1246" cy="792" rx="86" ry="28" />
        <ellipse cx="1246" cy="792" rx="86" ry="28" transform="rotate(-52 1246 792)" />
        <circle cx="1187" cy="748" r="5" />
      </g>
      <g className="drawing-spark">
        <path d="M797 322v54M770 349h54M778 330l38 38M816 330l-38 38" />
      </g>
      <g className="drawing-spark drawing-spark-small">
        <path d="M429 912v36M411 930h36M418 918l24 24M442 918l-24 24" />
      </g>
    </svg>
  );
}
