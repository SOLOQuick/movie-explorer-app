import { searchMovies } from './search';

const WishlistTab = (wishlistArray) => {
  const movies = Array.isArray(wishlistArray) ? wishlistArray : [];
  const wishlistHtml = `
    <html>
      <head>
        <title>Wishlist</title>
        <style>
          body { background: #120b0b; color: #166fd5; font-family: Arial, Helvetica, sans-serif; }
          .wishlist-container { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; margin-top: 9px; }
          .movie-item { border: 4px solid #81e0a7; border-radius: 20px; padding: 20px; margin: 20px; width: 250px; font-size: 25px; text-align: center; background-color: #3f67cb; }
          .movie-item img { max-width: 100%; border-radius: 20px; }
          h1 { font-family:'Times New Roman', Times, serif; margin-top: 1px; font-size:60px; font-style: italic; font-weight: 8000; text-shadow: 3px 3px #22b538; }
        </style>
      </head>
      <body>
        <h1>Wishlist</h1>
        <div class="wishlist-container">
          ${movies.length === 0
            ? '<div class="wishlist-empty-message">No movies in wishlist!</div>'
            : movies.map(movie => `
              <div class="movie-item">
                <img src="${movie.Poster || ''}" alt="${movie.Title || 'No title'} poster" />
              </div>
            `).join('')}
        </div>
      </body>
    </html>
  `;
  const newWindow = window.open();
  newWindow.document.body.innerHTML = wishlistHtml;
  
};

export default WishlistTab;