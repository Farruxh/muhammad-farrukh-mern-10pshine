import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

export default function SearchNotes() {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const text = queryParams.get("text");

  useEffect(() => {
    const fetchNotes = async () => {
      if (!text) return;
      try {
        const res = await fetch(`/api/v1/notes/search?text=${text}` , {
            method : "GET"
        });
        const data = await res.json();

        if (res.ok) {
          setNotes(data.data);
        } else {
          setError(data.message || "Something went wrong");
        }
      } catch (err) {
        setError("Failed to fetch notes");
      }
    };

    fetchNotes();
  }, [text]);

  const stripHTML = (html) => html.replace(/<[^>]*>?/gm, "");

  if (error) return <h2 className="text-2xl text-center mt-50 text-red-500">{error}</h2>;

  return (
    <>
      <h2 className="text-2xl text-center mt-6 font-semibold mb-6 text-black-200">
        Search Results for "<span className="text-black-400">{text}</span>"
      </h2>

      <div className="min-h-96 p-6 mt-7">
        {notes && notes.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 cursor-pointer">
                {notes.map((note) => (
                    <Link to={`/note/${note._id}`} key={note._id}>
                        <div
                          key={note._id}
                          className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                        >
                          <h3 className="text-lg font-semibold mb-1">{note.title}</h3>
                          <p className="text-gray-600 text-sm">{stripHTML(note.content).slice(0, 100)}</p>
                        </div>
                    </Link>
                ))}
            </div>
                ) : (
                <h2 className="text-center text-3xl mt-35">No notes found with this</h2>
                )}
      </div>
    </>
  );
}




{/* {notes.length === 0 ? (
        <p className="text-gray-400 text-center">No notes found.</p>
      ) : (
        <div className="grid gap-4">
          {notes.map((note) => (
            <div
              key={note._id}
              onClick={() => handleNoteClick(note._id)}
              className="p-4 rounded-lg bg-[#1a1a1a] text-gray-300 cursor-pointer hover:bg-[#242424] transition"
            >
              <h3 className="text-xl font-semibold mb-2">{note.title}</h3>
              <p className="text-sm text-gray-400">
                {stripHTML(note.content).slice(0, 100)}...
              </p>
            </div>
          ))}
        </div>
      )} */}