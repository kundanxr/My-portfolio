import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronDown, ChevronRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ChangingIcon } from "./Elements";
import { RidgeMark } from "./ProjectArt";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function Budget() {
  const [open, setOpen] = useState(false);
  const [buffer, setBuffer] = useState(100);
  const balance = 2100;
  const rent = 680;
  const bills = 80;
  return (
    <div className="demo-screen budget">
      <div className="demo-bar">
        <span className="pace-mark">Pace</span>
        <span>Until June 30</span>
      </div>
      <div className="budget-amount" aria-live="polite" aria-atomic="true">
        {usd.format(balance - rent - bills - buffer)}
        <span>Safe to spend</span>
      </div>
      <button type="button" className="demo-button press" aria-expanded={open} aria-controls="estimate" onClick={() => setOpen(!open)}>
        {open ? "Hide calculation" : "Show calculation"} <ChevronDown aria-hidden="true" size={18} />
      </button>
      {!open && <Image src="/images/rings.webp" alt="" width={376} height={325} />}
      <div id="estimate" hidden={!open}>
        <dl>
          <div><dt>Account balance</dt><dd>{usd.format(balance)}</dd></div>
          <div><dt>Rent</dt><dd>−{usd.format(rent)}</dd></div>
          <div><dt>Subscriptions</dt><dd>−{usd.format(bills)}</dd></div>
        </dl>
        <label className="flex justify-between" htmlFor="buffer">
          Cash buffer <span>−{usd.format(buffer)}</span>
        </label>
        <input id="buffer" name="buffer" type="range" min="0" max="400" step="25" value={buffer}
          aria-valuetext={usd.format(buffer)} onChange={(event) => setBuffer(event.target.valueAsNumber)} />
      </div>
    </div>
  );
}

const trails = [
  { name: "Pine valley", minutes: 95, time: "1 h 35 min", climb: 140, grade: "Easy", distance: 4.1, description: "A gentle climb from the valley floor to a quiet clearing in the pines." },
  { name: "Alpine loop", minutes: 160, time: "2 h 40 min", climb: 380, grade: "Moderate", distance: 6.8, description: "A steady climb to an open meadow, returning along the east side of the valley." },
  { name: "North traverse", minutes: 285, time: "4 h 45 min", climb: 910, grade: "Hard", distance: 11.4, description: "A rocky ascent followed by an exposed ridge, with a long descent through fir trees." },
];

function TrailFinder({ image }: { image: string }) {
  const [hours, setHours] = useState(3);
  const [route, setRoute] = useState<typeof trails[number] | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [shortlist, setShortlist] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const listTitle = useRef<HTMLHeadingElement>(null);
  const detailTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (route) {
      detailTitle.current?.focus();
    } else if (trigger.current) {
      // A trail removed from the shortlist no longer has a row to return to.
      (trigger.current.isConnected ? trigger.current : listTitle.current)?.focus();
      trigger.current = null;
    }
  }, [route, shortlist]);

  const showRoutes = trails.filter((trail) =>
    shortlist ? saved.includes(trail.name) : trail.minutes <= hours * 60
  );
  const marked = route ? saved.includes(route.name) : false;
  return (
    <div className="demo-screen trail-finder">
      <div className="demo-bar">
        <RidgeMark />
        <button type="button" className="press"
          onClick={() => { trigger.current = null; setShortlist(!shortlist); setRoute(null); }}>
          {shortlist ? "All trails" : `Shortlist (${saved.length})`}
        </button>
      </div>
      {route && (
        <div className="trail-detail">
          <button type="button" className="trail-back" onClick={() => setRoute(null)}>
            <ArrowLeft size={17} aria-hidden="true" /> {shortlist ? "Back to shortlist" : "Back to trails"}
          </button>
          <Image width={1280} height={1024} src={image} alt="Mountain path with a view of the valley" />
          <h3 ref={detailTitle} tabIndex={-1}>{route.name}</h3>
          <p>{route.time} · {route.distance} km · {route.climb} m up · {route.grade}</p>
          <p>{route.description}</p>
          <button type="button" className="demo-button press" aria-pressed={marked}
            onClick={() => setSaved(marked ? saved.filter((name) => name !== route.name) : [...saved, route.name])}>
            <ChangingIcon icon={marked ? BookmarkCheck : Bookmark} state={marked ? "saved" : "save"} size={18} />
            {marked ? "Remove from shortlist" : "Save to shortlist"}
          </button>
        </div>
      )}
      <div hidden={!!route}>
        <h3 ref={listTitle} tabIndex={-1}>{shortlist ? "Shortlist" : "How much time?"}</h3>
        {!shortlist && (
          <div className="hour-options" role="group" aria-label="Maximum hiking time">
            {[2, 3, 5].map((time) => (
              <button type="button" key={time} className="press" onClick={() => setHours(time)}
                aria-label={`Up to ${time} hours`} aria-pressed={time === hours}>{time} h</button>
            ))}
          </div>
        )}
        <p className="trail-count" role="status">
          {showRoutes.length === 1 ? "1 trail" : `${showRoutes.length} trails`}
          {shortlist ? " saved" : ` up to ${hours} hours`}
        </p>
        {showRoutes.map((trail) => (
          <button type="button" className="route-row" key={trail.name}
            onClick={(event) => { trigger.current = event.currentTarget; setRoute(trail); }}>
            <span>
              <strong>{trail.name}{saved.includes(trail.name) && <BookmarkCheck size={15} aria-label="Saved" />}</strong>
              <span>{trail.time} · {trail.climb} m up · {trail.grade}</span>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        ))}
        {!showRoutes.length && (
          <div>
            <p className="mb-5">Open a trail and save it to compare your favorites here.</p>
            <button type="button" className="demo-button press"
              onClick={(event) => { trigger.current = event.currentTarget; setShortlist(false); }}>
              Browse trails
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function WidthCheck({ image }: { image: string }) {
  const [feedback, setFeedback] = useState("");
  const [invalid, setInvalid] = useState(false);
  const width = 76;
  function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem("space") as HTMLInputElement;
    if (!field.validity.valid) {
      setInvalid(true);
      setFeedback("Enter a width from 1 to 999 cm, to one decimal place.");
      field.focus();
      return;
    }
    const extra = Math.round((field.valueAsNumber - width) * 10) / 10;
    if (extra === 0) setFeedback("Exact width. There’s no clearance on either side.");
    if (extra < 0) setFeedback(`The chair is ${-extra} cm wider than your space.`);
    if (extra > 0) setFeedback(`${extra} cm left across the width. Check depth and doorways too.`);
  }
  return (
    <div className="width-check">
      <Image src={image} alt="The Cove lounge chair in rust velvet" width={1280} height={1024} />
      <div>
        <span className="label">Forma</span>
        <h3>The Cove</h3>
        <p>Natural ash · Rust velvet</p>
        <p className="chair-width">{width} cm wide</p>
        <form onSubmit={compare} noValidate>
          <label htmlFor="space">Your space width (cm)</label>
          <input id="space" name="space" type="number" inputMode="decimal" autoComplete="off"
            min={1} max={999} step={.1} required defaultValue={82}
            onChange={() => { setInvalid(false); setFeedback(""); }}
            aria-invalid={invalid} aria-describedby="fit-result" />
          <button className="demo-button press" type="submit">Compare widths <ArrowRight size={17} aria-hidden="true" /></button>
          <p id="fit-result" role="status">{feedback}</p>
        </form>
      </div>
    </div>
  );
}

export function Prototype({ project }: { project: Project }) {
  return (
    <div className="prototype">
      <div className="prototype-stage">
        {project.art === "pace" && <Budget />}
        {project.art === "ridge" && <TrailFinder image={project.image} />}
        {project.art === "forma" && <WidthCheck image={project.image} />}
      </div>
      <p className="sample-note">Sample data only. Changes reset when you leave this study.</p>
    </div>
  );
}
