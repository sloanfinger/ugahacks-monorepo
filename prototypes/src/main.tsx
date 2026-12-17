import { createRoot } from "react-dom/client";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  RouterProvider,
  redirect,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Monitor, Smartphone, ArrowLeft } from "lucide-react";
import { Art } from "./art";
import {
  designs,
  Header,
  Site,
  pages,
  isPage,
  Logo,
  PageSelect,
  params,
  route,
  type Page,
} from "./navigation";
import { Student, Demo } from "./student";
import { Public } from "./public";
import "./styles.css";

function Gallery() {
  const [page, setPage] = useState<Page>("");
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    document.title = "Design directions | UGAHacks";
  }, []);
  return (
    <main className="gallery">
      <div className="gallery-bar">
        <div className="gallery-wrap">
          <Logo />
          <span className="project">Design review</span>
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
        </div>
      </div>
      <div className="gallery-wrap">
        <div className="gallery-heading">
          <div>
            <h1>Design directions</h1>
            <p>Compare three prototypes for the UGAHacks site and MyByte.</p>
          </div>
          <div className="start">
            Start on <PageSelect page={page} change={setPage} />
          </div>
        </div>
        <div className="covers">
          {designs.map((d) => (
            <Link
              key={d.id}
              to={route}
              params={params(d.id, page)}
              search={{ phone: phone || undefined }}
              className="cover"
            >
              <Art theme={d.id} />
              <div className="caption">
                <div className="spec">
                  <span>Direction {d.id.toUpperCase()}</span>
                  <span className="swatches">
                    {d.colors.map((color) => (
                      <i key={color} style={{ backgroundColor: color }} />
                    ))}
                  </span>
                </div>
                <h2>{d.name}</h2>
                <p>{d.description}</p>
                <div className="open">
                  Open prototype <ArrowUpRight size={19} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="library-note">
          <span>All prototypes use sample data.</span>
          <span>Use the grid menu on any page to switch designs.</span>
        </div>
      </div>
    </main>
  );
}

function Prototype() {
  const { theme, page } = prototype.useLoaderData();
  const { phone } = prototype.useSearch();
  useEffect(() => {
    document.title = pages[page] + " | UGAHacks";
    document
      .querySelector<HTMLElement>("#content")
      ?.focus({ preventScroll: true });
  }, [theme, page]);
  if (phone)
    return (
      <main className="phone">
        <Link to="/">
          <ArrowLeft size={17} /> All directions
        </Link>
        <iframe src={"/" + theme + "/" + page} title="Phone preview" />
      </main>
    );
  return (
    <Site.Provider value={{ theme, page }}>
      <div className={"site " + theme}>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header key={theme + page} />
        <main id="content" tabIndex={-1} key={page}>
          {page === "" || page === "contact" ? <Public /> : <Student />}
        </main>
      </div>
    </Site.Provider>
  );
}
const root = createRootRoute({ component: Demo });
const index = createRoute({
  getParentRoute: () => root,
  path: "/",
  component: Gallery,
});
const prototype = createRoute({
  getParentRoute: () => root,
  path: route,
  component: Prototype,
  validateSearch: (input: Record<string, unknown>): { phone?: boolean } => ({
    phone: input.phone === true || undefined,
  }),
  loader: ({ params }) => {
    const page = params._splat ?? "";
    if (!designs.some((d) => d.id === params.theme) || !isPage(page))
      throw redirect({ to: "/" });
    return { theme: params.theme, page };
  },
});
const router = createRouter({
  routeTree: root.addChildren([index, prototype]),
  scrollRestoration: true,
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
const target = document.getElementById("root");
if (target) createRoot(target).render(<RouterProvider router={router} />);
