import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import JoditEditor from "jodit-react";
import { useNavigate } from "react-router-dom";
import Dialog from "../../components/DialogBox/Dialog";

export default function AddNote() {
  const { register , handleSubmit, setValue } = useForm()
  const editor = useRef(null)
  const navigate = useNavigate()
  const config = {
    height: 225,
    readonly: false,
    placeholder: "Write your note here...",
    toolbarAdaptive: false,
    toolbarSticky: false,
    buttons: [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "outdent",
      "indent",
      "font",
      "fontsize",
      "brush",     
      "paragraph",
      "align",     
      "link",
      "table",
      "ul",
      "ol",
      "link",
      "fullsize"
    ],
    showCharsCounter: false,
    showWordsCounter: false,
    showXPathInStatusbar: false,
  }

  const handleAddNote = async (formData) => {
  const res = await fetch("/api/v1/notes/create-notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(formData),
  })

  const data = await res.json()

  if (res.ok) {
    navigate("/")
    alert(data.message )
  } else {
    alert(data.message || "Cannot create note")
  }
}

  return (
    <>
      <form
        onSubmit={handleSubmit(handleAddNote)}
        className="flex flex-col gap-3 max-w-4xl mt-5 mx-auto p-4 shadow-lg border rounded-sm"
      >
        <div className="font-bold text-xl">Note Title</div>
        <input
          type="text"
          placeholder="Enter Note title"
          {...register("title")}
          className="border p-2 rounded"
        />
        <div className="font-bold text-xl">Note Content</div>
        <JoditEditor
          ref={editor}
          onBlur={(newContent) => setValue("content" , newContent)}
          config={config}
        />

        <button
          type="submit"
          className="bg-gradient-to-br from-[#232526] to-[#414345] hover:bg-[#faeeee7d] text-white p-2 rounded cursor-pointer"
        >
          Add Note
        </button>
      </form>

    </>
  );
}
