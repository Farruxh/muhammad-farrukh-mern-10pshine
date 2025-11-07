import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Logout from "./Logout";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

// Mocks
jest.mock("../../context/AuthContext");
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
}));

global.alert = jest.fn();
global.fetch = jest.fn();

describe("Logout button", () => {
  const mockSetIsLoggedIn = jest.fn();
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ setIsLoggedIn: mockSetIsLoggedIn });
    useNavigate.mockReturnValue(mockNavigate);
  });

  it("opens dialog when logout button is clicked", () => {
    render(<Logout />);
    const logoutBtn = screen.getByText(/logout/i);
    fireEvent.click(logoutBtn);

    expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
  });

  it("calls logout API and navigates after confirming", async () => {
    fetch.mockResolvedValueOnce({ ok: true });

    render(<Logout />);
    fireEvent.click(screen.getByText(/logout/i)); // open dialog

    const confirmBtn = screen.getByText("Log out"); // inside dialog
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith("/api/v1/users/logout", expect.any(Object));
      expect(mockSetIsLoggedIn).toHaveBeenCalledWith(false);
      expect(mockNavigate).toHaveBeenCalledWith("/");
      expect(global.alert).toHaveBeenCalledWith("Account logged out successfully");
    });
  });
});
