import { createRoot } from "react-dom/client";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  RouterProvider,
  redirect,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowUpRight, Columns2, ArrowLeft } from "lucide-react";
import { Art } from "./art";
import {
  designs,
  pages,
  isPage,
  Logo,
  PageSelect,
  params,
  route,
  type Page,
  type Pair,
} from "./navigation";
import { Demo, PageControls } from "./demo";
import { Comparison, Devices, SitePreview } from "./comparison";
import "./styles.css";

function gallerySearch(input: Record<string, unknown>): {
  page?: Page;
  phone?: boolean;
} {
  return {
    page:
      (typeof input.page === "string" && isPage(input.page) && input.page) ||
      undefined,
    phone:
      typeof input.phone === "boolean"
        ? input.phone
        : window.matchMedia("(max-width: 620px)").matches,
  };
}
function Gallery() {
  const { page = "", phone = false } = index.useSearch();
  const navigate = index.useNavigate();
  function setPage(next: Page) {
    navigate({
      search: { page: next || undefined, phone },
      replace: true,
    });
  }
  function setPhone(next: boolean) {
    navigate({
      search: { page: page || undefined, phone: next },
      replace: true,
    });
  }
  useEffect(() => {
    document.title = "Design directions | UGAHacks";
  }, []);
  return (
    <main className="gallery">
      <div className="gallery-bar">
        <div className="gallery-wrap">
          <Logo />
          <span className="project">Design review</span>
          <Devices phone={phone} setPhone={setPhone} />
        </div>
      </div>
      <div className="gallery-wrap">
        <div className="gallery-heading">
          <div>
            <h1>Design directions</h1>
            <p>Compare three themes for UGAHacks and MyByte.</p>
          </div>
          <div className="start">
            <span>Start on</span> <PageSelect page={page} change={setPage} />
            <Link
              className="pair-link"
              to="/compare"
              search={{
                left: "a",
                right: "b",
                page: page || undefined,
                phone,
              }}
            >
              <Columns2 size={18} />
              Side by side
            </Link>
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
                  <span>
                    Direction {d.id.toUpperCase()}
                    {d.id === "a" && " · Reference"}
                  </span>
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
    <PageControls key={page}>
      <SitePreview theme={theme} page={page} />
    </PageControls>
  );
}
const root = createRootRoute({ component: Demo });
const index = createRoute({
  getParentRoute: () => root,
  path: "/",
  component: Gallery,
  validateSearch: gallerySearch,
});
const compare = createRoute({
  getParentRoute: () => root,
  path: "/compare",
  validateSearch: (input: Record<string, unknown>): Pair & { page?: Page } => {
    const left = designs.find((d) => d.id === input.left)?.id ?? "a";
    const right =
      designs.find((d) => d.id === input.right && d.id !== left)?.id ??
      (left === "a" ? "b" : "a");
    return { left, right, ...gallerySearch(input) };
  },
  component: function CompareRoute() {
    const { page = "", ...pair } = compare.useSearch();
    return <Comparison page={page} pair={pair} />;
  },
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
  routeTree: root.addChildren([index, compare, prototype]),
  scrollRestoration: true,
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
const target = document.getElementById("root");
if (target) createRoot(target).render(<RouterProvider router={router} />);
