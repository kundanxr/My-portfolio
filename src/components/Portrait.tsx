import { useId, useState } from "react";
import { profile } from "@/content/profile";

const paper = "M51 273C84 189 203 132 330 103C461 73 556 131 564 235C575 359 485 488 347 530C212 572 65 498 37 388C27 349 35 309 51 273Z";

function Stamp({ sketch }: { sketch: boolean }) {
  const pathId = useId();
  const label = sketch ? "Switch to photo" : "Switch to sketch";
  return (
    <span className="portrait-stamp">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id={pathId} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
        </defs>
        <g className="stamp-ring">
          <text fill="currentColor" fontSize="10.4" fontWeight="620">
            <textPath href={`#${pathId}`} textLength="275" lengthAdjust="spacing">
              {`${label} • ${label} • `.toUpperCase()}
            </textPath>
          </text>
        </g>
        <g transform="rotate(-12 60 60)" fill="currentColor">
          <path d="M48 35c5-1 3 10 2 15s-3 8-6 7c-4-1-1-22 4-22Zm27 2c5 0 2 13 0 18-1 3-4 4-6 2-2-4 1-19 6-20Z" />
          <path d="M31 63q5-6 10-4c3 2-2 4-3 6 6 21 32 30 45 1-3-3-3-6 0-6q6 1 8 9c-1 3-3 1-5-1-8 30-44 30-52-1-5 4-6 0-3-4Z" />
        </g>
      </svg>
    </span>
  );
}

export function Portrait() {
  const [sketch, setSketch] = useState(false);
  const id = useId();
  return (
    <button
      type="button"
      className="portrait"
      data-sketch={sketch}
      aria-label={`Switch to ${sketch ? "photo" : "sketch"} of ${profile.name}${profile.sample ? " (sample portrait)" : ""}`}
      onClick={() => setSketch(!sketch)}
    >
      <svg aria-hidden="true" viewBox="0 0 600 560" className="portrait-art">
        <defs>
          <pattern id={`${id}-grain`} width="156" height="156" patternUnits="userSpaceOnUse">
            <image href="/images/grain.png" width="156" height="156" />
          </pattern>
          <pattern id={`${id}-grid`} width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
            <path d="M23 0H0V23" stroke="currentColor" opacity=".4" fill="none" />
          </pattern>
          <clipPath id={`${id}-trim`}>
            <path d={paper} />
            <path d="M82 0H493V303H82Z" />
          </clipPath>
        </defs>
        <path d={paper} fill="currentColor" />
        <path d={paper} fill={`url(#${id}-grain)`} opacity=".2" style={{ mixBlendMode: "overlay" }} />
        <g clipPath={`url(#${id}-trim)`}>
          <image href={profile.portrait} x="33" width="534" height="563" />
          <g className="portrait-drawing">
            <path d={paper} fill="#e7e3ff" />
            <path d={paper} fill={`url(#${id}-grid)`} />
            <image href={profile.sketch} x="33" width="534" height="563" />
          </g>
        </g>
        <g className="portrait-notes" fill="currentColor">
          <g className="stars">
            <path d="M122 87Q125 126 154 130Q123 135 110 170Q111 135 79 129Q113 123 122 87Z" stroke="currentColor" strokeWidth="3.7" strokeLinejoin="round" fill="none" />
            <path d="M162 49Q160 69 179 74Q160 75 155 94Q155 76 139 71Q158 68 162 49Z" />
          </g>
          <path className="rays" d="M451 66c3-21 12-44 17-46 6-2 5 6 2 12l-16 36q-5 5-3-2Zm23 17c9-15 32-34 37-34 6 0 3 6-1 10-12 8-24 18-34 27-3 2-5 0-2-3Zm18 19c15-8 41-14 44-9 4 6-4 6-9 6l-34 7q-8 1-1-4Z" />
          <path
            className="loop"
            d="M-29 465c31 31 85 28 96-9 6-20-16-28-27-14-21 26-1 69 58 70m-13-13 16 14-19 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <Stamp sketch={sketch} />
    </button>
  );
}
