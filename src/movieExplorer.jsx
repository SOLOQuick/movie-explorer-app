import react,{ useEffect, useState } from 'react'
import './movieExplorer.css'
import { searchMovies } from './search';
import WishlistTab from './WishlistTab';

function MovieExplorer() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const handleSearch = async (query, pageNum) => {
  setIsLoading(true);
  const fetchMovies = await searchMovies(query, pageNum);
  setMovies((prevMovies) => {
    const allMovies = [...prevMovies, ...fetchMovies];
    const uniqueMovies = allMovies.filter(
      (movie, index, self) => self.findIndex(m => m.imdbID === movie.imdbID) === index
    );return uniqueMovies;
  });
  setIsLoading(false);
};
  
  useEffect(() => {
    handleSearch('movie', 1);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500 && !isLoading) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    }}, [isLoading]);

  useEffect(()=>{
    if (page>1){
      handleSearch(searchQuery||'movie',page);
    }},[page,searchQuery]);//to fetch more movies when state changes

  const handleSearchClick = () => {
    setMovies([]);//clear previous
    setPage(1);//reset page
    handleSearch(searchQuery, 1);
  };
  const wishlistContainer=document.getElementById('wishlist-container');
  if (wishlistContainer){
    wishlistContainer.innerHTML=wishlist;
  };
  return (
  <>
  <h4>Hi Welcome to,</h4>
  <h1><u>Movie Searching App</u></h1> 
  <input type="text" id="search-input" placeholder="Search for movies..." value={searchQuery} onChange={(a) => setSearchQuery(a.target.value)} />
  <button onClick={handleSearchClick}><b>Search</b></button>
    {movies.length === 0 && !isLoading && <h3>No movies found.</h3>}
    
    <div id="movie-list">{movies.map((movie) => (
      <div key={movie.imdbID} className="movie-item">
        <img src={movie.Poster} alt={`${movie.Title} poster`} />
        {/* movie details */}
        <h3>{movie.Title}</h3>
        <p>Year: {movie.Year}</p>
        <p>Rating: {movie.imdbRating ? movie.imdbRating : "N/A"}</p>
        <button onClick={() => {
  if (!wishlist.some(m => m.imdbID === movie.imdbID)) {
    setWishlist([...wishlist, movie]);
    console.log('Added movie:', movie);
  }
  alert("Movie added to wishlist!");
        }}>Wishlist</button>
      </div>
    ))}
    </div>
    <footer>
      <button onClick={() => WishlistTab(wishlist)}>View Wishlist</button>
    </footer>
  </>
)};
export default MovieExplorer;
