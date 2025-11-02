import { Link } from "react-router-dom";
import { useLoaderData } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Home(){
    const {setIsLoggedIn} = useAuth()
    setIsLoggedIn(true)
    const loaderData = useLoaderData()
    const notes = loaderData?.data
    console.log(loaderData);

    function stripHTML(html){
      return html.replace(/<[^>]*>?/gm , " ")
    }
  
    return(
        <>
          <div className="flex items-center justify-between mt-3">
            <h2 className="font-bold text-2xl pl-5">All Notes</h2>
            <Link to="/add-note" className="bg-[#2f2f2f] hover:bg-[#3a3a3a] px-3 py-2 mr-5 rounded-md text-gray-100 font-medium cursor-pointer"> 
              Add New Note
            </Link>
          </div>

          <div className="min-h-fit p-6 mt-7">
            {notes && notes.length > 0 ? (
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 cursor-pointer">
                {notes.map((note) => (
                  <Link to={`/note/${note._id}`} key={note._id}>
                  <div
                    key={note._id}
                    className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-semibold mb-1">{note.title}</h3>
                    <p className="text-gray-600 text-sm">{stripHTML(note.content).slice(0, 45)}</p>
                  </div>
                  </Link>
                ))}
              </div>
            ) : (
              <h2 className="text-center text-3xl mt-35">No notes found for this user</h2>
            )}
          </div>
        </>
    )
}


export const getAllNotes = async () => {
  const response = await fetch("/api/v1/notes/all-notes" , {
    method : "GET",
    credentials : "include"
  })
  const result = await response.json()
  return result
}