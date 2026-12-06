// Smoke tests: open every page of the site and check the basics. Every test
// also fails if React logs an error (invalid HTML nesting, missing keys...).
// Run once with:  npm run test:once   (plain "npm test" starts watch mode)
import { render, screen, cleanup, fireEvent, waitFor } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router";
import routes from "./route";

const projectPaths = routes[0].children
  .find((route) => route.path === "/projects")
  .children.filter((route) => route.path)
  .map((route) => `/projects/${route.path}`);

const pagePaths = ["/", "/projects", "/projects?page=2", "/projects?page=3", ...projectPaths];

function renderPage(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

// Comes from the installed @testing-library/react v13 itself, not from the site.
const IGNORED_ERRORS = [/ReactDOMTestUtils\.act` is deprecated/];

let consoleErrors;
beforeEach(() => {
  consoleErrors = [];
  jest.spyOn(console, "error").mockImplementation((...args) => {
    const message = args.map(String).join(" ");
    if (!IGNORED_ERRORS.some((pattern) => pattern.test(message))) {
      consoleErrors.push(message);
    }
  });
});
// Checked after EVERY test, not in one dedicated test: React prints each
// warning (e.g. invalid HTML nesting) only once, during the first render that
// triggers it, so a later test would never see it.
afterEach(() => {
  console.error.mockRestore();
  cleanup();
  expect(consoleErrors).toEqual([]);
});

test("there is a page for every project", () => {
  expect(projectPaths).toHaveLength(15);
});

test("the home page's project count matches the number of project pages", () => {
  renderPage("/");
  expect(screen.getByText(`${projectPaths.length} projects`)).toBeInTheDocument();
});

describe.each(pagePaths)("page %s", (path) => {
  test("renders without crashing", () => {
    renderPage(path);
    expect(screen.queryByText("Something went wrong")).toBeNull();
    expect(screen.queryByText("Page not found")).toBeNull();
  });

  test("has exactly one <h1>", () => {
    renderPage(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  test("sets its own tab title", () => {
    renderPage(path);
    expect(document.title).toMatch(/Alex Hristov/);
    if (path.startsWith("/projects/")) {
      const h1 = screen.getByRole("heading", { level: 1 }).textContent;
      expect(document.title).toBe(`${h1} | Alex Hristov`);
    }
  });
});

test.each(["/projects/does-not-exist", "/some/random/path"])(
  "unknown URL %s shows the 404 page",
  (path) => {
    renderPage(path);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
    expect(document.title).toBe("Page not found | Alex Hristov");
  }
);

// Clicking through the site like a visitor (not just opening pages directly).
test("navigating: projects page 2 -> project -> back to page 2 -> home", async () => {
  const router = createMemoryRouter(routes, { initialEntries: ["/projects?page=2"] });
  render(<RouterProvider router={router} />);
  const h1 = () => screen.getByRole("heading", { level: 1 });

  fireEvent.click(screen.getByRole("link", { name: "View Interactive Electronics details" }));
  await waitFor(() => expect(h1()).toHaveTextContent("Interactive Electronics"));
  expect(router.state.location.pathname).toBe("/projects/interactiveelectronics");
  expect(document.title).toBe("Interactive Electronics | Alex Hristov");

  // "Back to Projects" must return to page 2, not page 1.
  fireEvent.click(screen.getByRole("link", { name: "Back to Projects" }));
  await waitFor(() => expect(h1()).toHaveTextContent("Portfolio"));
  expect(router.state.location.search).toBe("?page=2");
  expect(screen.getByRole("heading", { level: 2, name: "Interactive Electronics" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Home" }));
  await waitFor(() => expect(h1()).toHaveTextContent("Alex Hristov"));
  expect(router.state.location.pathname).toBe("/");
  expect(document.title).toBe("Alex Hristov | Software Developer Portfolio");
});
