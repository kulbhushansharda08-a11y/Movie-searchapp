
import "./App.css"
import {useState} from 'react'

const App=()=>{
  const [search,setSearch]=useState("");
  const[result,setResult]=useState([]);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);

  async function searchMovie(e){
    e.preventDefault();
    let api="4293bbdc"
    let url = `https://www.omdbapi.com/?apikey=${api}&s=${encodeURIComponent(search)}`;

    try{
      setLoading(true);
      setError("");
      setResult([]);

      const res=await fetch(url);
      const data=await res.json();

      if(data.Response === "False")
        throw new Error(data.Error);

      setResult(data.Search || []);
    }
    catch(err){
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
  }

  return(<>
    <div className="container">
      <h1>Movie Search</h1>

      <form onSubmit={searchMovie}>
        <input type="search" value={search}
        onChange={(e)=>setSearch(e.target.value)}/>
        <button>Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="movie-List">
        {result.map((val) => {
          return(
            <div className="movie">
              <img src={val.Poster} alt="" />
              <h4>{val.Title}</h4>
            </div>
          )
        })}
      </div>
    </div>
  </>)
}

export default App
