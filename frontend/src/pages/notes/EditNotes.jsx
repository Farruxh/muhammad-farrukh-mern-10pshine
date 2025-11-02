import { useForm } from "react-hook-form";
import { useLoaderData , useNavigate } from "react-router-dom";
import JoditEditor from "jodit-react";
import { useEffect, useRef } from "react";

export default function EditNotes(){
    const { data : note } = useLoaderData()
    const navigate = useNavigate()
    const {register , handleSubmit , setValue} = useForm()
    const editor = useRef(null)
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

    useEffect(() => {
      setValue("title" , note.title)
      setValue("content" , note.content)
    } , [note , setValue])

    const handleEditNote = async (formData) => {
      const res = await fetch(`/api/v1/notes/${note._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          updatedtitle: formData.title,
          updatedContent: formData.content
        })
      })

      const result = await res.json()
      if (result.success) {
        console.log("Result:", result);
        alert(result.message)
        navigate(`/note/${note._id}`)
      } else {
        console.log("Error:", error);
      }
    }

    return (
      <>
        <form
        onSubmit={handleSubmit(handleEditNote)}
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
          value={note.content}
          onChange={(newContent) => setValue("content" , newContent)}
          config={config}
        />

        <button
          type="submit"
          className="bg-gradient-to-br from-[#232526] to-[#414345] hover:bg-[#faeeee7d] text-white p-2 rounded cursor-pointer"
        >
          Update Note
        </button>
        </form>
        
      </>
    )
}