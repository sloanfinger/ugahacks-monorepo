import { Management } from "./manage";
import { useLayoutEffect, useRef, useState } from "react";
import { useControls, useData, type Person } from "./demo";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  FileSpreadsheet,
  Download,
  GraduationCap,
  ScanLine,
  UserRound,
  Ticket,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "./components/ui/button";
import { Go, useGo, useSite } from "./navigation";
import { venue } from "./events";
import { Art } from "./art";
import { Progress, Reflection, totals } from "./progress";

function Auth() {
  const { page, theme } = useSite();
  const { person, setPerson, setSignedIn } = useData();
  const signup = page === "sign-up";
  const go = useGo();
  const [name, setName] = useControls().name;
  const title = signup ? "Sign up" : "Sign in";
  return (
    <div className="wrap split auth">
      <aside>
        <Art theme={theme} />
      </aside>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          setPerson({ ...person, name });
          setSignedIn(true);
          go("dashboard");
        }}
      >
        <div>
          <h1>{title}</h1>
          <p>
            Use the sample account. This demo keeps your changes until you
            reload.
          </p>
        </div>
        {signup && (
          <label>
            Display name
            <input
              required
              pattern=".*\S.*"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        )}
        <label>
          Email
          <input type="email" value={person.email} readOnly />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="off"
            readOnly
            value="demo-only"
          />
        </label>
        <Button>
          {title} <ArrowRight />
        </Button>
        <p>
          {signup ? "Already have an account?" : "New to MyByte?"}{" "}
          <Go page={signup ? "sign-in" : "sign-up"}>
            {signup ? "Sign in" : "Sign up"}
          </Go>
        </p>
      </form>
    </div>
  );
}
function Pass() {
  return (
    <section className="panel pass">
      <h2>Check-in pass</h2>
      <div className="qr">
        <QRCodeSVG
          value="MYBYTE-DEMO-2048"
          title="Sample check-in code for pass MB 2048"
          size={164}
          marginSize={4}
        />
      </div>
      <b>MB 2048</b>
      <p>Show this code at check-in.</p>
    </section>
  );
}
function Dashboard() {
  const { theme } = useSite();
  const { person, registration } = useData();
  return (
    <div className="wrap page">
      <h1>Hi, {person.name.trim().split(" ")[0]}!</h1>
      <div className="dash">
        <section className="panel event-card">
          <div>
            <div className="registration-status">
              {registration ? "Registered" : "Registration open"}
            </div>
            <h2>UGAHacks 12</h2>
            <p>
              <CalendarDays />
              Feb 5 to 7, 2027
            </p>
            <p>
              <MapPin />
              {venue(theme)}
            </p>
            <Button asChild>
              <Go page={registration ? "confirmation" : "register"}>
                {registration ? "View confirmation" : "Register now"}
                <ArrowRight />
              </Go>
            </Button>
          </div>
          <img src="/byte-12.png" alt="" />
        </section>
        <Pass />
        <section className="panel quick">
          <h2>Quick links</h2>
          <Go page="el">
            <GraduationCap />
            <span>
              EL progress
              <small>
                {totals.counted} h counted · {totals.pending} h pending
              </small>
            </span>
            <ChevronRight />
          </Go>
          <Go page="profile">
            <UserRound />
            My profile
            <ChevronRight />
          </Go>
          <Go page="register">
            <Ticket />
            {registration ? "Edit registration" : "Event registration"}
            <ChevronRight />
          </Go>
        </section>
      </div>
      {theme !== "n" && (
        <div className="staff">
          <span>Organizer previews</span>
          <Go page="attendance">
            <FileSpreadsheet />
            Attendance
          </Go>
          <Go page="scanner">
            <ScanLine />
            Scanner
          </Go>
        </div>
      )}
    </div>
  );
}
function PersonFields({
  value,
  change,
}: {
  value: Person;
  change: (p: Person) => void;
}) {
  return (
    <>
      <label>
        Display name
        <input
          required
          pattern=".*\S.*"
          value={value.name}
          onChange={(e) => change({ ...value, name: e.target.value })}
        />
      </label>
      <label>
        Email
        <input readOnly value={value.email} />
      </label>
      <label>
        School
        <input
          required
          value={value.school}
          onChange={(e) => change({ ...value, school: e.target.value })}
        />
      </label>
      <div className="pair">
        <label>
          Major
          <input
            required
            value={value.major}
            onChange={(e) => change({ ...value, major: e.target.value })}
          />
        </label>
        <label>
          Year
          <select
            value={value.year}
            onChange={(e) => change({ ...value, year: e.target.value })}
          >
            {[
              "First year",
              "Second year",
              "Third year",
              "Fourth year",
              "Graduate",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
    </>
  );
}
function Profile() {
  const { setPerson } = useData();
  const [draft, change] = useControls().profile;
  const [saved, setSaved] = useControls().saved;
  return (
    <div className="wrap page narrow">
      <h1>Profile</h1>
      <form
        className="panel form"
        onChange={() => setSaved(false)}
        onSubmit={(e) => {
          e.preventDefault();
          setPerson(draft);
          setSaved(true);
        }}
      >
        <PersonFields value={draft} change={change} />
        <div className="actions">
          <Button>Save changes</Button>
          {saved && <span role="status">Profile saved.</span>}
          <Go page="dashboard">Dashboard</Go>
        </div>
      </form>
    </div>
  );
}
function Register() {
  const { setPerson, register } = useData();
  const {
    step: [step, setStep],
    form: [form, set],
  } = useControls();
  const steps = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    steps.current?.ownerDocument.defaultView?.scrollTo(0, 0);
  }, [step]);
  const go = useGo();
  function move(next: number) {
    setStep(next);
    steps.current?.querySelectorAll("li")[next]?.focus();
  }
  return (
    <div className="wrap page narrow">
      <h1>Registration</h1>
      <p className="registration-date">UGAHacks 12 · Feb 5 to 7, 2027</p>
      <ol className="steps" ref={steps} aria-label="Registration steps">
        {["Your details", "Event needs", "Review"].map((s, i) => (
          <li
            tabIndex={-1}
            key={s}
            aria-current={step === i ? "step" : undefined}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>
      <form
        className="panel form"
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 2) move(step + 1);
          else {
            register(form);
            setPerson(form.person);
            go("confirmation");
          }
        }}
      >
        {step === 0 ? (
          <PersonFields
            value={form.person}
            change={(person) => set({ ...form, person })}
          />
        ) : step === 1 ? (
          <>
            <label>
              Hackathon experience
              <select
                value={form.experience}
                onChange={(e) => set({ ...form, experience: e.target.value })}
              >
                <option>My first hackathon</option>
                <option>I've attended before</option>
              </select>
            </label>
            <label>
              Shirt size
              <select
                value={form.shirt}
                onChange={(e) => set({ ...form, shirt: e.target.value })}
              >
                {["XS", "S", "M", "L", "XL", "2XL", "3XL", "No shirt"].map(
                  (x) => (
                    <option key={x}>{x}</option>
                  ),
                )}
              </select>
            </label>
            <label>
              Dietary needs <span>Optional</span>
              <input
                value={form.diet}
                onChange={(e) => set({ ...form, diet: e.target.value })}
                placeholder="For example, vegetarian"
              />
            </label>
          </>
        ) : (
          <>
            <div>
              <h2>{form.person.name}</h2>
              <p>{form.person.email}</p>
              <p>{form.person.school}</p>
              <p>
                {form.person.major} · {form.person.year}
              </p>
            </div>
            <div>
              <h2>{form.experience}</h2>
              <p>Shirt size: {form.shirt}</p>
              <p>Dietary needs: {form.diet || "None listed"}</p>
            </div>
            <p>Registration also updates your MyByte profile for this demo.</p>
          </>
        )}
        <div className="actions">
          {step > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => move(step - 1)}
            >
              Back
            </Button>
          )}
          <Button type="submit" key={step}>
            {step === 2 ? "Confirm registration" : "Continue"} <ArrowRight />
          </Button>
        </div>
      </form>
    </div>
  );
}
function Confirmation() {
  const { theme } = useSite();
  const { registration } = useData();
  return (
    <div className="wrap page narrow">
      <div className="panel confirmation">
        <CheckCircle2 size={54} />
        <h1>You're registered!</h1>
        <p>UGAHacks 12 · Feb 5 to 7, 2027 · {venue(theme)}</p>
        <p>
          {registration
            ? "Your registration is saved for this demo."
            : "This is a sample confirmation."}{" "}
          Show your MyByte pass at check-in.
        </p>
        <Button asChild>
          <Go page="dashboard">
            Go to dashboard <ArrowRight />
          </Go>
        </Button>
        <Go page="register">Edit registration</Go>
      </div>
    </div>
  );
}
function Organizer() {
  const { page } = useSite();
  const scan = page === "scanner";
  const {
    workspace: { org, programs, imports, setImports, checkedIn, setCheckedIn },
  } = useData();
  const choices = [
    {
      id: org,
      title: org === "UGAHacks" ? "UGAHacks 12" : "Intro to circuits",
    },
    ...programs.filter((p) => p.owner === org && p.published),
  ];
  const [event, setEvent] = useState<string>(org);
  const done = scan ? checkedIn : imports.includes(event);
  function setDone(value: boolean) {
    if (scan) setCheckedIn(value);
    else
      setImports((list) =>
        value ? [...list, event] : list.filter((id) => id !== event),
      );
  }
  return (
    <div className="wrap page narrow">
      <h1>{scan ? "Check-in scanner" : "Attendance"}</h1>
      <section className="panel form">
        {scan ? (
          <h2>UGAHacks 12</h2>
        ) : (
          <label>
            {org} event
            <select value={event} onChange={(e) => setEvent(e.target.value)}>
              {choices.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
        )}
        {scan ? (
          <>
            <div className="scan">
              {done ? <Check size={80} /> : <ScanLine size={100} />}
            </div>
            <p role="status">
              {done
                ? "Alex River checked in. Pass MB 2048."
                : "Try a sample pass. The camera stays off."}
            </p>
            <Button onClick={() => setDone(!done)}>
              {done ? "Reset scanner" : "Simulate scan"}
            </Button>
          </>
        ) : (
          <>
            <p>attendance.csv · 4 rows · {done ? "2 imported" : "2 ready"}</p>
            <ul>
              {["alex", "sky", "alex", "pat"].map((name, i) => (
                <li className="between csv" key={i}>
                  <span>{name}@example.com</span>
                  <b>
                    {i === 2
                      ? "Duplicate"
                      : i === 3
                        ? "Unmatched"
                        : done
                          ? "Imported"
                          : "Ready"}
                  </b>
                </li>
              ))}
            </ul>
            <p role="status">
              {done
                ? "Imported 2 sample rows. Skipped 2 rows."
                : "Only matched students count. The preview skips duplicates and unmatched rows."}
            </p>
            <Button onClick={() => setDone(!done)}>
              {done ? "Reset preview" : "Import 2 rows"}
            </Button>
            {done && (
              <a
                download={"attendance-" + event + ".csv"}
                href={
                  "data:text/csv;charset=utf-8," +
                  encodeURIComponent(
                    "Email,Status\nalex@example.com,Verified\nsky@example.com,Verified",
                  )
                }
              >
                <Download size={16} />
                Export verified attendance
              </a>
            )}
          </>
        )}
        {scan && <Go page="attendees">View registrations</Go>}
        <Go page="dashboard">Back to dashboard</Go>
      </section>
    </div>
  );
}
export function Student() {
  const { page } = useSite();
  const { entries, save, workspace } = useData();
  switch (page) {
    case "sign-in":
    case "sign-up":
      return <Auth />;
    case "dashboard":
      return <Dashboard />;
    case "profile":
      return <Profile />;
    case "register":
      return <Register />;
    case "confirmation":
      return <Confirmation />;
    case "el":
      return <Progress entries={entries} />;
    case "revision":
    case "reflection":
      return <Reflection entries={entries} save={save} />;
    case "scanner":
    case "attendance":
      return <Organizer key={workspace.org} />;
    default:
      return <Management />;
  }
}
