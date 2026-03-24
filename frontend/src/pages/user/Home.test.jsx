// Home.test.jsx
import { render, screen } from "@testing-library/react";
import Home from "./Home";

// Mock react-router hooks
jest.mock("react-router-dom", () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
  useLoaderData: () => ({
    data: [
      { _id: "1", title: "Note 1", content: "<p>Content 1</p>" },
      { _id: "2", title: "Note 2", content: "<p>Content 2</p>" },
    ],
  }),
}));

// Mock AuthContext
jest.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ setIsLoggedIn: jest.fn() }),
}));

test("renders notes and add note link", () => {
  render(<Home />);

  // Add note button
  expect(screen.getByText(/add new note/i)).toBeInTheDocument();

  // Notes titles
  expect(screen.getByText("Note 1")).toBeInTheDocument();
  expect(screen.getByText("Note 2")).toBeInTheDocument();

  // Notes content (stripped HTML)
  expect(screen.getByText("Content 1")).toBeInTheDocument();
  expect(screen.getByText("Content 2")).toBeInTheDocument();
});
