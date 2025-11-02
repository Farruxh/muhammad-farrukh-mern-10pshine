export async function getSingleNoteLoader( {params} ){
  const res = await fetch(`/api/v1/notes/${params.notesId}` , {
  method : "GET",
  credentials : "include"
  })

  const result = await res.json()
  return result
}