import { useControls } from "./demo";
import {
  Check,
  Clock3,
  ArrowRight,
  Layers,
  RotateCcw,
  PencilLine,
  Info,
  Circle,
  CalendarClock,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Go, useGo, useSite } from "./navigation";

export type Reflections = { reflection: string; revision: string };
export const feedback =
  "Describe one change you made after watching someone use your prototype.";
const statuses = {
  counted: { text: "Verified and counted", icon: Check },
  pending: { text: "Pending review", icon: Clock3 },
  revision: { text: "Revision requested", icon: RotateCcw },
  reflection: { text: "Needs a reflection", icon: PencilLine },
  overlap: { text: "Overlap hold", icon: Layers },
};
type Activity = { name: string; date: string; host: string; sro: boolean } & (
  | { kind: "counted"; hours: number }
  | { kind: "pending" | "reflection" | "revision"; hours: number }
  | { kind: "overlap"; hours: number; held: number }
);
const circuits = {
  name: "Intro to circuits",
  date: "Jan 20",
  host: "Robotics Club + Open Lab",
  sro: true,
  kind: "reflection",
  hours: 1.25,
} satisfies Activity;
const revision = {
  name: "Prototyping lab",
  date: "Jan 17",
  host: "Design Club",
  sro: true,
  kind: "revision",
  hours: 1,
} satisfies Activity;
const activities: Activity[] = [
  circuits,
  revision,
  {
    name: "Git workshop",
    date: "Jan 15",
    host: "Code Collective",
    sro: false,
    kind: "pending",
    hours: 1.5,
  },
  {
    name: "Community build night",
    date: "Jan 12",
    host: "Athens Makers",
    sro: false,
    kind: "overlap",
    hours: 2,
    held: 0.5,
  },
  {
    name: "Interface design",
    date: "Jan 12",
    host: "Design Club + Computing Society",
    sro: true,
    kind: "counted",
    hours: 2.25,
  },
  {
    name: "Open source sprint",
    date: "Jan 9",
    host: "Athens Makers",
    sro: false,
    kind: "counted",
    hours: 3,
  },
];
function credit(a: Activity) {
  const pending =
    a.kind === "counted" ? 0 : a.kind === "overlap" ? a.held : a.hours;
  return { pending, counted: a.hours - pending };
}
export const totals = activities.reduce(
  (sum, a) => {
    const { pending, counted } = credit(a);
    return {
      counted: sum.counted + counted,
      pending: sum.pending + pending,
      sro: sum.sro + (a.sro ? counted : 0),
    };
  },
  { pending: 0, counted: 0, sro: 0 },
);
const tiers = [
  ["Beginner", 12],
  ["Intermediate", 9],
  ["Advanced", 6],
] satisfies [string, number][];
function Summary() {
  const { theme } = useSite();
  const [tier, setTier] = useControls().tier;
  const target = tiers.find(([name]) => name === tier)?.[1] ?? 12;
  const { counted, pending, sro } = totals;
  const fraction = Math.min(counted / target, 1);
  return (
    <div className="progress-layout">
      <section className="panel overview">
        <div className="between">
          <h2>Involvement hours</h2>
          <select
            className="tier"
            aria-label="Preview project tier"
            value={tier}
            onChange={(e) => setTier(e.target.value)}
          >
            <option value="">Tier pending</option>
            {tiers.map(([name]) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="stats">
          {theme === "b" && (
            <div
              className="ring"
              aria-hidden="true"
              style={{
                background: `conic-gradient(var(--primary) ${fraction * 100}%,var(--muted) 0)`,
              }}
            >
              <img src="/byte-12.png" alt="" />
            </div>
          )}
          <div>
            <strong>{counted}</strong>
            <span> / {target} h</span>
            <p>Counted</p>
          </div>
          <div>
            <strong>{pending}</strong>
            <span> h</span>
            <p>Pending</p>
          </div>
        </div>
        {theme !== "b" && (
          <div className="meter" aria-hidden="true">
            <i style={{ width: fraction * 100 + "%" }} />
            <b
              style={{
                width: Math.min(1 - fraction, pending / target) * 100 + "%",
              }}
            />
          </div>
        )}
        {tier ? (
          <p>
            {tier} project ·{" "}
            {counted >= target
              ? "Total hours met."
              : target - counted + " more hours needed."}
          </p>
        ) : (
          <>
            <p>Aim for 12 hours until your project tier is set.</p>
            <ul className="tiers">
              {tiers.map(([name, n]) => (
                <li key={name}>
                  {name} <b>{n} h</b>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="sro">
          <div className="between">
            <h3>UGA student organizations</h3>
            <b>{sro} / 3 h</b>
          </div>
          <div className="meter">
            <i style={{ width: Math.min(sro / 3, 1) * 100 + "%" }} />
          </div>
          <p>These SRO hours are part of your counted total.</p>
        </div>
      </section>
      <section className="panel conditions">
        <h2>Other requirements</h2>
        <ul>
          <li>
            <Check />
            <div>
              Information session<p>Completed on Jan 8</p>
            </div>
          </li>
          <li>
            <Circle />
            <div>
              Hackathon<p>0 of 36 hours</p>
            </div>
          </li>
          <li>
            <Circle />
            <div>
              Project
              <p>
                {tier ? tier + " tier assessed" : "Awaiting project submission"}
              </p>
            </div>
          </li>
        </ul>
        <p>
          UGA gives final approval outside MyByte. This page shows your progress
          only.
        </p>
      </section>
    </div>
  );
}
function needsAction(activity: Activity, entries: Reflections) {
  return (
    (activity.kind === "reflection" || activity.kind === "revision") &&
    !entries[activity.kind]
  );
}
function ActivityBoard({
  items,
  entries,
}: {
  items: Activity[];
  entries: Reflections;
}) {
  const lanes = [
    { title: "To do", items: items.filter((a) => needsAction(a, entries)) },
    {
      title: "In review",
      items: items.filter(
        (a) => a.kind !== "counted" && !needsAction(a, entries),
      ),
    },
    { title: "Complete", items: items.filter((a) => a.kind === "counted") },
  ];
  return (
    <div className="lanes">
      {lanes.map((lane) => (
        <div key={lane.title} className="lane">
          <h3>
            {lane.title} <span>{lane.items.length}</span>
          </h3>
          <ul>
            {lane.items.map((a) => (
              <ActivityRow key={a.name} activity={a} entries={entries} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
function ActivityRow({
  activity: a,
  entries,
}: {
  activity: Activity;
  entries: Reflections;
}) {
  const editable =
    a.kind === "reflection" || a.kind === "revision" ? a.kind : null;
  const submitted = editable && entries[editable] !== "";
  const key = submitted ? "pending" : a.kind;
  const { icon: Icon, text } = statuses[key];
  const { pending, counted } = credit(a);
  return (
    <li className="activity">
      <div>
        <h3>{a.name}</h3>
        <p>
          {a.date} · {a.host}
          {a.sro ? " · SRO" : ""}
        </p>
      </div>
      <span className={"status " + key}>
        <Icon size={15} />
        {text}
      </span>
      <div className="hours">
        {counted > 0 && <span>{counted} h counted</span>}
        {pending > 0 && <span>{pending} h pending</span>}
      </div>
      <div>
        {editable && (
          <Go page={editable}>
            {submitted ? "Edit" : a.kind === "revision" ? "Revise" : "Write"}{" "}
            <ArrowRight size={16} />
          </Go>
        )}
      </div>
      {a.kind === "overlap" && (
        <p className="row-note">
          Of 2 approved hours, 0.5 h overlaps with Interface design. Reviewers
          will check that time.
        </p>
      )}
      {a.kind === "reflection" && (
        <p className="row-note">
          {submitted
            ? "Reflection submitted. Attendance is still pending."
            : "The club has yet to upload attendance. You can write now."}
        </p>
      )}
    </li>
  );
}
export function Progress({ entries }: { entries: Reflections }) {
  const { theme } = useSite();
  const [action, setAction] = useControls().action;
  const visible = action
    ? activities.filter((a) => needsAction(a, entries))
    : activities;
  return (
    <div className="wrap page progress">
      <div className="eyebrow">Experiential Learning · 2026 / 27</div>
      <h1>EL progress</h1>
      {theme === "e" && (
        <div className="task-jump">
          <strong>Reflections to finish</strong>
          {!entries.reflection && (
            <Go page="reflection">
              {circuits.name}
              <ArrowRight size={16} />
            </Go>
          )}
          {!entries.revision && (
            <Go page="revision">
              {revision.name}
              <ArrowRight size={16} />
            </Go>
          )}
          {entries.reflection && entries.revision && (
            <span>Both submitted</span>
          )}
        </div>
      )}
      <Summary />
      <section className="ledger">
        <div className="between">
          <h2>Activities</h2>
          <div className="filter" role="group" aria-label="Activity filter">
            <button aria-pressed={!action} onClick={() => setAction(false)}>
              All clubs
            </button>
            <button aria-pressed={action} onClick={() => setAction(true)}>
              Needs action
            </button>
          </div>
        </div>
        <p>
          Hours count once attendance is verified and your reflection is
          approved.
        </p>
        {theme === "g" && !action ? (
          <ActivityBoard items={visible} entries={entries} />
        ) : (
          <ul>
            {visible.map((a) => (
              <ActivityRow key={a.name} activity={a} entries={entries} />
            ))}
          </ul>
        )}
        {!visible.length && (
          <p role="status">
            You're caught up. No reflections need your attention.
          </p>
        )}
        <p className="reminder">
          <CalendarClock size={18} /> Aim to submit by Jan 31. You can still
          submit or edit after that date.
        </p>
      </section>
    </div>
  );
}
export function Reflection({
  entries,
  save,
}: {
  entries: Reflections;
  save: (e: Reflections) => void;
}) {
  const { page } = useSite();
  const go = useGo();
  const a = page === "revision" ? revision : circuits;
  const entry = entries[a.kind];
  const editing = !!entry || a.kind === "revision";
  const [draft, setValue] = useControls().reflection;
  const value =
    draft ??
    (entry ||
      (editing
        ? "I built a paper prototype of a campus bus tracker. We tested the route picker with two students and changed the layout after the first test."
        : ""));
  return (
    <div className="wrap page narrow">
      <Go page="el">Back to EL progress</Go>
      <h1>{editing ? "Edit" : "Write"} reflection</h1>
      <form
        className="panel form"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) {
            save({ ...entries, [a.kind]: value.trim() });
            go("el");
          }
        }}
      >
        <div>
          <h2>{a.name}</h2>
          <p>
            {a.date} · {a.host} · {a.hours} h
          </p>
        </div>
        <div className="notice">
          <Info />
          <div>
            {entry
              ? "Your reflection is pending review. You can update it here."
              : editing
                ? "Revision requested. " + feedback
                : "Attendance is pending. You can submit before the club uploads attendance."}
          </div>
        </div>
        <label>
          What did you do, and what did you learn?
          <textarea
            required
            rows={7}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Describe a decision you made during the activity."
          />
        </label>
        <p>Suggested date: Jan 31. You can still edit or submit later.</p>
        <Button disabled={!value.trim()}>
          {entry
            ? "Update reflection"
            : editing
              ? "Submit revision"
              : "Submit reflection"}
          <ArrowRight />
        </Button>
      </form>
    </div>
  );
}
