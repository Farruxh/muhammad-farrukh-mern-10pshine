import { render, screen, fireEvent } from "@testing-library/react";
import Header from "./Header";
import React from "react";


jest.mock("../../context/AuthContext", () => ({
  useAuth: jest.fn(),
}));
import { useAuth } from "../../context/AuthContext";


const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
  useNavigate: () => mockNavigate,
  MemoryRouter: ({ children }) => <div>{children}</div>,
}));

jest.mock("../Buttons/Logout", () => () => <button>Logout</button>);
jest.mock("./AccountMenu", () => () => <button>Account</button>);

test("renders MyNotes title", () => {
  useAuth.mockReturnValue({ isLoggedIn: false });
  render(<Header />);
  expect(screen.getByText("MyNotes")).toBeInTheDocument();
});

test("shows login and signup buttons when not logged in", () => {
  useAuth.mockReturnValue({ isLoggedIn: false });
  render(<Header />);
  expect(screen.getByText("Login")).toBeInTheDocument();
  expect(screen.getByText("Sign Up")).toBeInTheDocument();
});

test("shows search input when logged in", () => {
  useAuth.mockReturnValue({ isLoggedIn: true });
  render(<Header />);
  expect(screen.getByPlaceholderText("Search notes...")).toBeInTheDocument();
});

test("navigates on Enter key press", () => {
  useAuth.mockReturnValue({ isLoggedIn: true });
  render(<Header />);
  const input = screen.getByPlaceholderText("Search notes...");
  fireEvent.change(input, { target: { value: "test" } });
  fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
  expect(mockNavigate).toHaveBeenCalledWith("/search?text=test");
});

test("shows logout and account buttons when logged in", () => {
  useAuth.mockReturnValue({ isLoggedIn: true });
  render(<Header />);
  expect(screen.getByText("Logout")).toBeInTheDocument();
  expect(screen.getByText("Account")).toBeInTheDocument();
});
