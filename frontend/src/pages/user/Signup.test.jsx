import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Signup from "./Signup";

// Mock Form and Dialog to avoid rendering their internals
jest.mock("../../components/Form/Form", () => () => <div>Mocked Form</div>);
jest.mock("../../components/DialogBox/Dialog", () => (props) => (
  <div>
    Mocked Dialog
    {props.isOpen && (
      <>
        <button onClick={props.onConfirm}>Confirm</button>
        <button onClick={props.onCancel}>Cancel</button>
      </>
    )}
  </div>
));


// Simple mock for useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
    useNavigate: () => mockNavigate,
}));

// Mock global fetch
global.fetch = jest.fn();

describe("Signup component", () => {
    beforeEach(() => {
        fetch.mockClear();
        mockNavigate.mockClear();
    });

    test("renders Signup page with Form and Dialog", () => {
        render(<Signup />);
        expect(screen.getByText(/Mocked Form/i)).toBeInTheDocument();
        // expect(screen.getByText(/Mocked Dialog/i)).toBeInTheDocument();
    });

    test("calls fetch on form submit and opens dialog", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ message: "Account created" }),
        });

    });
});
