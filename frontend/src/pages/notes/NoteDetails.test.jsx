import { render, screen, fireEvent, waitFor , within } from "@testing-library/react";
import NoteDetails from "./NoteDetails";
import { useNavigate, useLoaderData, useParams } from "react-router-dom";
import React from "react";

// Mock react-router-dom hooks
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
  useLoaderData: jest.fn(),
  useParams: jest.fn(),
}));

describe("NoteDetails component", () => {
  const mockNavigate = jest.fn();
  const note = { title: "Test Note", content: "<p>Test content</p>" };
  const notesId = "123";

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
    useLoaderData.mockReturnValue({ data: note });
    useParams.mockReturnValue({ notesId });
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders note title and truncated content", () => {
    render(<NoteDetails />);
    expect(screen.getByText("Test Note")).toBeInTheDocument();
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  test("opens and handles delete dialog correctly", async () => {
    render(<NoteDetails />);
    const deleteButton = screen.getByText("Delete");
    fireEvent.click(deleteButton);

    // Dialog should appear
    expect(screen.getByText(/are you sure you want to delete your note/i)).toBeInTheDocument();

    // Click main Delete button
const mainDeleteButton = screen.getAllByText("Delete")[0]; // pick the first Delete button
fireEvent.click(mainDeleteButton);

// Now the dialog opens, get the Delete button inside the dialog
const dialog = screen.getByText(/are you sure you want to delete your note/i).closest("div");
const dialogDeleteButton = within(dialog).getByText("Delete");
fireEvent.click(dialogDeleteButton);


    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(`/api/v1/notes/${notesId}`, { method: "DELETE" });
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  test("edit button navigates to edit page", () => {
    render(<NoteDetails />);
    const editButton = screen.getByText("Edit");
    fireEvent.click(editButton);
    expect(mockNavigate).toHaveBeenCalledWith(`/note/${notesId}/edit`, { state: { note } });
  });
});
