async function searchMovies(query ='movie',page=1) {  //for asynchronous code
  const API_URL=`http://www.omdbapi.com/?apikey=c26db7bb&s=${query}&page=${page}`;
  
  try{
    const response = await fetch(API_URL);//fetch returns Promise
    const data = await response.json();//response.json parses json data from response body
    if (data.Response === "True") {
      return data.Search;
    }else{
      return [];
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
}
export {searchMovies};