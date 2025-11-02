jest.mock("../../components/Form/Form", () => () => <div>Mocked Form</div>);
jest.mock("../../context/AuthContext", () => ({
  useAuth: jest.fn(),
}));
jest.mock("react-router-dom", () => ({
  useNavigate: () => jest.fn(),
  MemoryRouter: ({ children }) => <div>{children}</div>,
}));

import { render, screen } from "@testing-library/react";
import Login from "./Login";
import { useAuth } from "../../context/AuthContext";

test("renders login page", () => {
  useAuth.mockReturnValue({ setIsLoggedIn: jest.fn() });
  render(<Login />);
  expect(screen.getByText("Mocked Form")).toBeInTheDocument();
});
