import {
  Link,
  useLocation,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  ChevronDown,
  Monitor,
  Smartphone,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Header,
  Site,
  designs,
  pages,
  PageSelect,
  params,
  route,
  type SiteView,
  type Pair,
  type Page,
} from "./navigation";
import { Portal } from "./portal";
import { Student } from "./student";
import { Public } from "./public";
import { PageControls } from "./demo";

export function SitePreview({ theme, page, pair }: SiteView) {
  const root = useRef<HTMLDivElement>(null);
  const studio = theme === "m" || theme === "n";
  const router = useRouter();
  // Repeated links to the same section leave the URL unchanged.
  useEffect(
    () =>
      router.subscribe("onBeforeNavigate", ({ fromLocation, toLocation }) => {
        if (toLocation.hash && fromLocation?.href === toLocation.href) {
          root.current?.ownerDocument
            .getElementById(toLocation.hash)
            ?.scrollIntoView();
        }
      }),
    [router],
  );
  return (
    <Site.Provider value={{ theme, page, pair }}>
      <div ref={root} className={"site " + theme + (studio ? " studio" : "")}>
        <a
          className="skip"
          href="#content"
          onClick={(event) => {
            if (!pair) return;
            event.preventDefault();
            event.currentTarget.ownerDocument
              .getElementById("content")
              ?.focus();
          }}
        >
          Skip to content
        </a>
        <Header key={theme + page} />
        <Portal key={page}>
          <main id="content" tabIndex={-1} key={page}>
            {page === "" ||
            page === "contact" ||
            page === "events" ||
            page === "el-credit" ? (
              <Public />
            ) : (
              <Student />
            )}
          </main>
        </Portal>
      </div>
    </Site.Provider>
  );
}

export function Devices({
  phone,
  setPhone,
}: {
  phone: boolean;
  setPhone: (next: boolean) => void;
}) {
  return (
    <div role="group" aria-label="Preview size" className="devices">
      <button
        aria-label="Desktop"
        aria-pressed={!phone}
        onClick={() => setPhone(false)}
      >
        <Monitor size={17} />
        <span>Desktop</span>
      </button>
      <button
        aria-label="Phone"
        aria-pressed={phone}
        onClick={() => setPhone(true)}
      >
        <Smartphone size={17} />
        <span>Phone</span>
      </button>
    </div>
  );
}

// A separate document gives each preview its own media queries. The portal
// keeps navigation and form state in the same React tree as the gallery.
function PreviewFrame({
  theme,
  page,
  pair,
}: {
  theme: string;
  page: Page;
  pair: Pair;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [doc, setDoc] = useState<Document>();
  const [source] = useState(() => {
    const styles = Array.from(
      document.querySelectorAll('style,link[rel="stylesheet"]'),
      (style) => style.outerHTML,
    ).join("");
    return (
      '<!doctype html><html lang="en"><head><title>UGAHacks preview</title>' +
      styles +
      "</head><body></body></html>"
    );
  });
  const hash = useLocation({ select: (location) => location.hash });
  const width = pair.phone ? 390 : 1280;
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element?.parentElement) return;
    const observer = new ResizeObserver(([size]) => {
      if (!size?.contentRect.width) return;
      const scale = size.contentRect.width / width;
      element.style.transform = "scale(" + scale + ")";
      element.style.height = Math.ceil(size.contentRect.height / scale) + "px";
    });
    observer.observe(element.parentElement);
    return () => observer.disconnect();
  }, [width]);
  useEffect(() => {
    if (!doc) return;
    if (!hash) {
      doc.defaultView?.scrollTo(0, 0);
      return;
    }
    // Font metrics change where each homepage section starts.
    let cancelled = false;
    doc.fonts.ready.then(() => {
      if (!cancelled) doc.getElementById(hash)?.scrollIntoView();
    });
    return () => {
      cancelled = true;
    };
  }, [doc, hash, theme, width]);
  return (
    <div className="frame-box">
      <iframe
        ref={frame}
        title={pages[page] + " in " + designs.find((d) => d.id === theme)?.name}
        style={{ width }}
        srcDoc={source}
        onLoad={(event) => {
          const preview = event.currentTarget.contentDocument;
          if (preview) setDoc(preview);
        }}
      />
      {doc &&
        createPortal(
          <SitePreview page={page} theme={theme} pair={pair} />,
          doc.body,
        )}
    </div>
  );
}

const sides = ["left", "right"] as const;
export function Comparison({ page, pair }: { page: Page; pair: Pair }) {
  const { left, right, phone = false } = pair;
  const navigate = useNavigate({ from: "/compare" });
  function update(change: Partial<Pair & { page: Page }>) {
    navigate({
      search: { ...pair, page: page || undefined, ...change },
      hash: change.page === undefined ? true : undefined,
    });
  }
  const swap = () => update({ left: right, right: left });
  useEffect(() => {
    document.title = pages[page] + " side by side | UGAHacks";
  }, [page]);
  return (
    <main className="gallery comparison" data-phone={phone}>
      <div className="gallery-bar">
        <div className="gallery-wrap">
          <Link
            to="/"
            search={{ phone: pair.phone, page: page || undefined }}
            aria-label="All directions"
          >
            <ArrowLeft size={18} /> <span>All directions</span>
          </Link>
          <h1>Side by side</h1>
          <PageSelect page={page} change={(page) => update({ page })} />
          <Devices phone={phone} setPhone={(phone) => update({ phone })} />
        </div>
      </div>
      <div className="pair-grid">
        {sides.map((side) => {
          const theme = pair[side];
          const name = designs.find((d) => d.id === theme)?.name;
          return (
            <div className="pair-choice" key={side}>
              <div className="page-select">
                <select
                  aria-label={side === "left" ? "Left design" : "Right design"}
                  value={theme}
                  onChange={(e) => {
                    const next = e.target.value;
                    if (next === left || next === right) swap();
                    else update({ [side]: next });
                  }}
                >
                  {designs.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.id.toUpperCase()} · {d.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </div>
              <Link
                to={route}
                params={params(theme, page)}
                search={{ phone: pair.phone }}
                aria-label={"Open " + name + " on its own"}
                title={"Open " + name + " on its own"}
              >
                <ArrowUpRight size={19} />
              </Link>
            </div>
          );
        })}
        <button
          className="swap"
          aria-label="Swap designs"
          title="Swap designs"
          onClick={swap}
        >
          <ArrowLeftRight size={18} />
        </button>
        <PageControls key={page}>
          {sides.map((side) => (
            <PreviewFrame
              key={side}
              page={page}
              pair={pair}
              theme={pair[side]}
            />
          ))}
        </PageControls>
      </div>
    </main>
  );
}
