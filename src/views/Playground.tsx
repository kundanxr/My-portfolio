import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { ChangingIcon } from "@/components/Elements";

function TypeStudy() {
  const [text, setText] = useState("Play");
  const [weight, setWeight] = useState(620);
  return (
    <section className="experiment">
      <div className="experiment-stage type-study">
        <label className="label" htmlFor="specimen">Edit the word</label>
        <input
          type="text"
          name="specimen"
          id="specimen"
          autoComplete="off"
          spellCheck={false}
          maxLength={10}
          placeholder="Aa"
          value={text}
          onChange={(event) => setText(event.target.value)}
          style={{
            fontWeight: weight,
            fontSize: `max(1.25rem, ${Math.min(32, 97 / Math.max(text.length * .75, 1))}cqw)`,
          }}
        />
        <div className="study-control">
          <label htmlFor="weight">Weight</label>
          <input type="range" name="weight" id="weight" min={150} max={900} step={10}
            value={weight} onChange={(event) => setWeight(event.target.valueAsNumber)} />
          <output htmlFor="weight">{weight}</output>
        </div>
      </div>
      <h2>Variable type</h2>
      <p>Try your own word and see how Geist’s weight changes its voice.</p>
    </section>
  );
}

function LineStudy() {
  const [angle, setAngle] = useState(10);
  return (
    <section className="experiment">
      <div className="experiment-stage line-study">
        <svg viewBox="-200 -170 400 340" role="img" aria-label={`A flower drawn with 36 ellipses, each rotated by ${angle} degrees`}>
          {Array.from({ length: 36 }, (_, index) => (
            <ellipse key={index} cx={0} cy={-63} rx={38} ry={96} stroke="currentColor"
              fill="none" strokeWidth={2.3} transform={`rotate(${index * angle})`} />
          ))}
          <circle r="13" fill="currentColor" />
        </svg>
        <div className="study-control">
          <label htmlFor="angle">Rotation</label>
          <input id="angle" type="range" name="angle" min={2} max={24} step={1}
            value={angle} onChange={(event) => setAngle(event.target.valueAsNumber)}
            aria-valuetext={`${angle} degrees`} />
          <output htmlFor="angle">{angle}°</output>
        </div>
      </div>
      <h2>One line, many forms</h2>
      <p>Change the angle between 36 identical ellipses to draw a new mark.</p>
    </section>
  );
}

function SwitchStudy() {
  const [night, setNight] = useState(false);
  return (
    <section className="experiment wide-study">
      <div className="experiment-stage switch-study" data-night={night}>
        <svg className="hills" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle className="sun" cx="341" cy="153" r="70" />
          <path className="moon" d="M868 85a67 67 0 1 0 75 80 69 69 0 0 1-75-80Z" />
          <g className="sky-stars" fill="#fbf7dd">
            {[[344, 160], [422, 75], [755, 124], [1050, 65], [917, 235], [480, 197], [665, 60], [190, 52], [570, 305]].map(([x, y]) => (
              <path key={x} transform={`translate(${x} ${y})`} d="M0-12Q1 0 9 0Q0 0 0 12Q0 0-9 0Q-1 0 0-12Z" />
            ))}
          </g>
          <path className="summit" d="M0 132 121 119 282 219 377 190 449 243 565 292 692 237 761 251 847 202 976 227 1154 120 1200 105V420H0Z" />
          <path className="valley" d="M0 162C210 142 346 300 585 304S991 146 1200 202V420H0Z" />
          <path className="plain" d="M0 370C142 251 296 254 461 292S822 385 1200 247V420H0Z" />
          <path className="pines" d="M0 303C364 448 607 395 766 346S1061 288 1200 312V420H0Z" />
        </svg>
        <button className="scene-switch press" type="button" aria-label="Night mode in landscape" role="switch"
          aria-checked={night} onClick={() => setNight(!night)}>
          <span><ChangingIcon icon={night ? Moon : Sun} state={night ? "night" : "day"} size={30} /></span>
        </button>
        <span aria-hidden="true" className="scene-label">{night ? "Night" : "Day"}</span>
      </div>
      <h2>From day to night</h2>
      <p>A switch that changes the whole landscape. The icon, position and label all tell you what’s on.</p>
    </section>
  );
}

export function Playground() {
  return (
    <div className="wrap">
      <div className="inner-lead">
        <h1 className="display">Play<em>ground.</em></h1>
        <p className="lede">Small, interactive studies in type, shape and motion. Personal experiments, not shipped products.</p>
      </div>
      <div className="experiments">
        <TypeStudy />
        <LineStudy />
        <SwitchStudy />
      </div>
    </div>
  );
}
