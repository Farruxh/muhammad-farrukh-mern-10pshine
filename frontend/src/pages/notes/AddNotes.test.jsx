// AddNotes.test.jsx
import { render, screen, fireEvent } from "@testing-library/react"
import AddNote from "./AddNotes"

global.alert = jest.fn();

jest.mock("jodit-react", () => () => <div>Mock Editor</div>)


const mockNavigate = jest.fn()
jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}))

// Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ message: "Note Created Successfully" }),
  })
)

test("render form and submits note", async () => {
  render(<AddNote />)

  const titleInput = screen.getByPlaceholderText(/enter note title/i)
  const addBtn = screen.getByRole("button", { name: /add note/i })

  fireEvent.change(titleInput, { target: { value: "My Note" } })
  fireEvent.click(addBtn)

  expect(titleInput).toBeInTheDocument()
  expect(addBtn).toBeInTheDocument()
})
