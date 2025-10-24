import { useState } from "react"
import data from "./data"

const App = () => {
 const Data = data

 const [currentPage,setCurrentPage] = useState(1)
 const itemPerPage = 5
  console.log("CurrentPage",currentPage)
  console.log("ItemPerPage",itemPerPage)
  console.log("Length",Data.length/itemPerPage)
 const startIndex = (currentPage-1)*itemPerPage
 const currentItems = Data.slice(startIndex,startIndex+itemPerPage)
 console.log("startIndex",startIndex)
 console.log("currentItems",currentItems)
  return (
    <div>app
      {
        currentItems.map((n,index)=>(
          <h1 key={index}>{n}</h1>
        ))
      }
      <button onClick={()=>setCurrentPage(p=>p-1)} disabled={currentPage===1}>Prev</button>
      {
        Array.from({length:Data.length/itemPerPage},(_,i)=>i+1).map(page=>(
          
            <button key={page} onClick={()=>setCurrentPage(page)}>
              {page}
            </button>
        )
        )
      }
      <button onClick={()=>setCurrentPage(p=>p+1)} disabled={currentPage*itemPerPage>=Data.length}>Next</button>
    </div>
  )
}

export default App

/*
BACKEND-PAGINATION

// GET /movies?page=2&limit=5
app.get("/movies", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  const skip = (page - 1) * limit;

  const movies = await Movie.find().skip(skip).limit(limit);
  const total = await Movie.countDocuments(); // total movies

  res.json({
    page,
    totalPages: Math.ceil(total / limit),
    data: movies
  });
});

*/