
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi, beforeEach, afterEach } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

const books = [
  {
    id: "books-01",
    title: "Robot Garden",
    creator: "Mina Reed",
    category: "Science fiction",
    minutes: 240,
    description: "Fictional practice book for the science fiction collection."
  },
  {
    id: "books-02",
    title: "River Sketches",
    creator: "Leo Park",
    category: "Art",
    minutes: 180,
    description: "Fictional practice book for the art collection."
  }
];

beforeEach(() => {
  localStorage.clear();

  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => books
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});

function renderApp(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

// Test 1: Search for a book by title
test("filters books by search title", async () => {
  const user = userEvent.setup();

  renderApp("/books");

  await screen.findByText("Robot Garden");

  await user.type(
    screen.getByLabelText("Search books:"),
    "Robot"
  );

  expect(screen.getByText("Robot Garden")).toBeInTheDocument();
  expect(screen.queryByText("River Sketches")).not.toBeInTheDocument();
});

// Test 2: Navigate to book details
test("displays the selected book details", async () => {
  const user = userEvent.setup();

  renderApp("/books");

  await user.click(
    await screen.findByRole("link", { name: "Robot Garden" })
  );

  expect(
    await screen.findByText("Estimated reading time: 240 minutes")
  ).toBeInTheDocument();

  expect(screen.getByText("Author: Mina Reed")).toBeInTheDocument();
});

// Test 3: Add a valid reading session
test("adds a valid reading session", async () => {
  const user = userEvent.setup();

  renderApp("/planner");

  await screen.findByRole("option", { name: "Robot Garden" });

  await user.selectOptions(
    screen.getByLabelText("Select a book:"),
    "books-01"
  );

  await user.type(
    screen.getByLabelText("Reading minutes:"),
    "20"
  );

  await user.click(
    screen.getByRole("button", { name: "Add to Reading Plan" })
  );

  expect(
    screen.getByText("Reading session added successfully.")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Total planned reading time: 20 minutes")
  ).toBeInTheDocument();
});

// Test 4: Reject negative reading minutes
test("rejects negative reading minutes", async () => {
  const user = userEvent.setup();

  renderApp("/planner");

  await screen.findByRole("option", { name: "Robot Garden" });

  await user.selectOptions(
    screen.getByLabelText("Select a book:"),
    "books-01"
  );

  const minutes = screen.getByLabelText("Reading minutes:");

  await user.type(minutes, "-10");

  await user.click(
    screen.getByRole("button", { name: "Add to Reading Plan" })
  );

  expect(minutes).toBeInvalid();

  expect(
    screen.getByText("No reading sessions planned yet.")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Total planned reading time: 0 minutes")
  ).toBeInTheDocument();
});

// Test 5: Calculate total planned reading time
test("calculates total minutes for multiple sessions", async () => {
  const user = userEvent.setup();

  renderApp("/planner");

  await screen.findByRole("option", { name: "Robot Garden" });

  await user.selectOptions(
    screen.getByLabelText("Select a book:"),
    "books-01"
  );

  await user.type(
    screen.getByLabelText("Reading minutes:"),
    "20"
  );

  await user.click(
    screen.getByRole("button", { name: "Add to Reading Plan" })
  );

  await user.selectOptions(
    screen.getByLabelText("Select a book:"),
    "books-02"
  );

  await user.type(
    screen.getByLabelText("Reading minutes:"),
    "30"
  );

  await user.click(
    screen.getByRole("button", { name: "Add to Reading Plan" })
  );

  expect(
    screen.getByText("Total planned reading time: 50 minutes")
  ).toBeInTheDocument();

  expect(
    within(screen.getByRole("list")).getAllByRole("listitem")
  ).toHaveLength(2);
});
