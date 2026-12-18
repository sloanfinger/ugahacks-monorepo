import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Download,
  Pencil,
  Plus,
  Users,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Go, useSite } from "./navigation";
import { useData } from "./demo";
import {
  blankProgram,
  privileges,
  localDate,
  eventTime,
  type Member,
  type Program,
} from "./workspace";

function EventEditor({
  item,
  finish,
}: {
  item: Program;
  finish: (message: string) => void;
}) {
  const {
    workspace: { setPrograms },
  } = useData();
  const [duration, setDuration] = useState(String(item.duration));
  const [hours, setHours] = useState(String(item.hours));
  return (
    <form
      className="panel form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const read = (key: string) => String(data.get(key) ?? "").trim();
        const program: Program = {
          ...item,
          id: item.id || crypto.randomUUID(),
          title: read("title"),
          date: read("date"),
          time: read("time"),
          duration: Number(duration),
          place: read("place"),
          cohost: read("cohost"),
          hours: Number(hours),
          description: read("description"),
          justification: read("justification"),
          published: read("visibility") === "public",
        };
        setPrograms((current) => [
          ...current.filter((p) => p.id !== program.id),
          program,
        ]);
        finish(
          program.title +
            (program.published
              ? program.owner === "UGAHacks"
                ? " is on the Events page."
                : " is on the public calendar."
              : " is a private draft."),
        );
      }}
    >
      <h2>{item.id ? "Edit event" : "New event"}</h2>
      <label>
        Event name
        <input
          autoFocus
          name="title"
          required
          pattern=".*\S.*"
          defaultValue={item.title}
        />
      </label>
      <div className="pair">
        <label>
          Date
          <input
            name="date"
            type="date"
            required
            min="2026-08-01"
            max="2027-07-31"
            defaultValue={item.date}
          />
        </label>
        <label>
          Start time (Eastern)
          <input name="time" type="time" required defaultValue={item.time} />
        </label>
      </div>
      <label>
        Location or meeting link
        <input
          name="place"
          pattern=".*\S.*"
          required
          defaultValue={item.place}
        />
      </label>
      <label>
        Co-hosts (optional)
        <input name="cohost" defaultValue={item.cohost} />
        <span>
          {item.owner} manages attendance and reviews. Co-hosts appear on the
          listing.
        </span>
      </label>
      <label>
        Public description
        <textarea
          name="description"
          required
          rows={3}
          defaultValue={item.description}
        />
      </label>
      <div className="pair">
        <label>
          Duration in hours
          <input
            type="number"
            min="0.25"
            max="24"
            step="0.25"
            required
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </label>
        <label>
          EL involvement hours
          <input
            type="number"
            required
            min="0"
            max={duration}
            step="0.25"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <span>Use quarter hours. Enter 0 for no EL credit.</span>
        </label>
      </div>
      {Number(hours) > 0 && (
        <label>
          Learning goals (optional)
          <textarea
            name="justification"
            rows={2}
            defaultValue={item.justification}
          />
          <span>Only reviewers see these goals.</span>
        </label>
      )}
      <label>
        Visibility
        <select
          name="visibility"
          defaultValue={item.published ? "public" : "draft"}
        >
          <option value="draft">Private draft</option>
          <option value="public">Publish on Events</option>
        </select>
      </label>
      <div className="actions">
        <Button>Save event</Button>
        <Button type="button" variant="outline" onClick={() => finish("")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function EventManager() {
  const {
    workspace: { org, programs },
  } = useData();
  const [editing, setEditing] = useState<Program>();
  const [message, setMessage] = useState("");
  if (editing)
    return (
      <EventEditor
        item={editing}
        finish={(text) => {
          setMessage(text);
          setEditing(undefined);
        }}
      />
    );
  return (
    <>
      <div className="between">
        <Button onClick={() => setEditing({ ...blankProgram, owner: org })}>
          <Plus />
          New event
        </Button>
        <Go page="events" hash={org === "UGAHacks" ? undefined : "partners"}>
          {org === "UGAHacks" ? "Public events" : "Public calendar"}{" "}
          <ArrowUpRight size={16} />
        </Go>
      </div>
      {message && <p role="status">{message}</p>}
      {org === "UGAHacks" && (
        <section className="panel stack">
          <h2>UGAHacks 12</h2>
          <p>February 5 to 7, 2027</p>
          <div className="actions">
            <Go page="attendees">
              View registrations <Users size={18} />
            </Go>
            <Go page="scanner">
              Open scanner <ArrowUpRight size={16} />
            </Go>
          </div>
        </section>
      )}
      {programs
        .filter((p) => p.owner === org)
        .map((item) => (
          <section className="panel stack" key={item.id}>
            <div className="between">
              <span className={item.published ? "credit eligible" : "credit"}>
                {item.published ? "Published" : "Draft"}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditing(item)}
                aria-label={"Edit " + item.title}
              >
                <Pencil />
                Edit
              </Button>
            </div>
            <h2>{item.title}</h2>
            <p>
              <CalendarDays className="inline mr-2" size={17} />
              {localDate(item.date).toLocaleDateString("en-US", {
                dateStyle: "medium",
              })}{" "}
              · {eventTime(item)} ET · {item.place}
            </p>
            <p>
              {item.hours ? item.hours + " h EL" : "No EL credit"}
              {item.cohost && " · With " + item.cohost}
            </p>
          </section>
        ))}
      <p>
        Only published events appear on the Events page. This demo resets on
        reload.
      </p>
    </>
  );
}

function Permissions() {
  const {
    workspace: { org, members, setMembers },
  } = useData();
  const [editing, setEditing] = useState<Member>();
  const [message, setMessage] = useState("");
  const scoped = members.filter((m) => m.org === org);
  function remove(member: Member) {
    setMembers((list) => list.filter((m) => m !== member));
    setMessage("Removed access for " + member.email + ".");
    setEditing(undefined);
  }
  return (
    <>
      <p>
        Try officer permissions for {org}. This demo sends no email and grants
        no real access.
      </p>
      {scoped.map((m) => (
        <div key={m.email} className="between access-row">
          <div>
            <strong>{m.email}</strong>
            <p>{m.access.join(" · ")}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditing(m);
              setMessage("");
            }}
            aria-label={"Edit " + m.email}
          >
            <Pencil />
            Edit
          </Button>
        </div>
      ))}
      <form
        className="panel form"
        key={editing?.email ?? "new"}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const email = String(data.get("email")).trim().toLowerCase();
          const access = data.getAll("access").map(String);
          if (!access.length) {
            setMessage("Select at least one permission.");
            return;
          }
          if (!editing && scoped.some((m) => m.email === email)) {
            setMessage(
              "This officer already has access. Edit their permissions above.",
            );
            return;
          }
          const next = { email, org, access };
          setMembers((current) => [
            ...current.filter((m) => m !== editing),
            next,
          ]);
          e.currentTarget.reset();
          setEditing(undefined);
          setMessage("Saved permissions for " + email + ".");
        }}
      >
        <h2>{editing ? "Edit officer" : "Add an officer"}</h2>
        <label>
          Officer email
          <input
            type="email"
            name="email"
            readOnly={!!editing}
            defaultValue={editing?.email}
            required
            placeholder="name@example.com"
          />
        </label>
        <fieldset>
          <legend>Permissions</legend>
          {privileges.map((right) => (
            <label key={right} className="tick">
              <input
                type="checkbox"
                name="access"
                value={right}
                defaultChecked={editing?.access.includes(right)}
              />
              {right}
            </label>
          ))}
        </fieldset>
        <p role="status">{message}</p>
        <div className="actions">
          <Button>{editing ? "Save permissions" : "Add officer"}</Button>
          {editing && (
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditing(undefined);
                  setMessage("");
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => remove(editing)}
              >
                Remove access
              </Button>
            </>
          )}
        </div>
      </form>
    </>
  );
}
function Reviews() {
  const {
    workspace: { org, decisions, setDecisions },
  } = useData();
  const robotics = org === "Robotics Club";
  const decision = decisions[org];
  return (
    <form
      className="panel form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setDecisions((current) => ({
          ...current,
          [org]: {
            status: String(data.get("decision")),
            note: String(data.get("note")),
          },
        }));
      }}
    >
      <div>
        <h2>{robotics ? "Intro to circuits" : "Git essentials"}</h2>
        <p>Sky Vale · {robotics ? "1.25" : "1.5"} h · Attendance verified</p>
      </div>
      <blockquote>
        {robotics
          ? "I expected the LED to light up as soon as I wired the sensor. It stayed dark, so I measured the voltage across each connection. I found a loose ground and learned how to isolate a wiring problem."
          : "I practiced resolving a merge conflict with a partner. Reading the history together helped us decide which edits to keep."}
      </blockquote>
      <label>
        Decision
        <select
          name="decision"
          defaultValue={decision?.status ?? "Pending review"}
        >
          <option>Approved</option>
          <option>Revision requested</option>
          <option>Pending review</option>
        </select>
      </label>
      <label>
        Feedback for the student
        <textarea name="note" rows={3} defaultValue={decision?.note} />
      </label>
      <Button>Save review</Button>
      <p role="status">
        {decision
          ? "Saved review for Sky Vale. " + decision.status + "."
          : "Pending review"}
      </p>
    </form>
  );
}
function Registrations() {
  const {
    workspace: { checkedIn },
  } = useData();
  const rows = [
    ["Alex River", "M", "Vegetarian", checkedIn ? "Checked in" : "Registered"],
    ["Sky Vale", "S", "None", "Checked in"],
    ["Jordan Gale", "XL", "Vegan", "Registered"],
  ];
  return (
    <section className="panel stack">
      <h2>UGAHacks 12</h2>
      <p>
        {rows.length} registered · {checkedIn ? 2 : 1} checked in
      </p>
      {rows.map(([name, shirt, diet, status]) => (
        <div key={name} className="between access-row">
          <div>
            <strong>{name}</strong>
            <p>
              Shirt {shirt} · Diet: {diet}
            </p>
          </div>
          <span className="credit">{status}</span>
        </div>
      ))}
      <div className="actions">
        <Button asChild>
          <Go page="scanner">Open scanner</Go>
        </Button>
        <a
          download="ugahacks-12.csv"
          href={
            "data:text/csv;charset=utf-8," +
            encodeURIComponent(
              "Name,Shirt,Diet,Status\n" +
                rows.map((row) => row.join(",")).join("\n"),
            )
          }
        >
          <Download size={18} />
          Export CSV
        </a>
      </div>
    </section>
  );
}
export function Management() {
  const { page } = useSite();
  const {
    workspace: { org },
  } = useData();
  const views = {
    manage: ["Manage events", EventManager],
    permissions: ["Permissions", Permissions],
    reviews: ["Review reflections", Reviews],
    attendees: ["Registrations", Registrations],
  } as const;
  if (
    page !== "manage" &&
    page !== "permissions" &&
    page !== "reviews" &&
    page !== "attendees"
  )
    return null;
  const [title, View] = views[page];
  return (
    <div className="wrap page management">
      <h1>{title}</h1>
      <p className="scope">
        {page === "attendees" ? "UGAHacks" : org} · 2026–27
      </p>
      <View key={org} />
    </div>
  );
}
