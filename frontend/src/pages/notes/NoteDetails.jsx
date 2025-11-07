import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Dialog from "../../components/DialogBox/Dialog";

export default function NoteDetails() {
  const { notesId } = useParams(); 
  const { data: note } = useLoaderData();
  const navigate = useNavigate();
  function stripHTML(html){
    return html.replace(/<[^>]*>?/gm , " ")
  }
  const [isOpen , setIsOpen] = useState(false)

  const handleEdit = () => {
    navigate(`/note/${notesId}/edit`, { state: { note } });
  };

  const handleDelete = async () => {
    setIsOpen(true)
  };

  const handleOnConfirm = async () => {
    setIsOpen(false)
    const res = await fetch(`/api/v1/notes/${notesId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      navigate("/")
      alert("Note Deleted Successfully")
    }
  }

  const handleOnCancel = () => {
    setIsOpen(false)
  }

  return (
    <div className="p-8 mt-10 max-w-4xl mx-auto rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="bg-gradient-to-br from-[#232526] to-[#414345] hover:from-[#3f4345] hover:to-[#515356] text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            Delete 
          </button>
        </div>
      </div>
      <p className="text-gray-700 whitespace-pre-wrap">{stripHTML(note.content).slice(0, 100)}</p>

      <Dialog
          isOpen={isOpen}
          title="Confirm Delete Your note"
          message="Are you sure you want to delete your note?"
          onConfirmText="Cancel"
          onConfirm={handleOnCancel}
          onCancelText="Delete"
          onCancel={handleOnConfirm}
      /> 
    </div>
  );
}
