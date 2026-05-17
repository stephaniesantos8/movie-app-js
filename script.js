let searchButton = document.getElementById('search-button');
let searchInput = document.getElementById('search-input');
let movieList = document.getElementById('movie-list');

const API_KEY = 'f5035f2b';

searchButton.addEventListener("click", function () {

    let movieName = searchInput.value;

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`)
        .then(response => response.json())

        .then(data => {

            console.log(data);

            movieList.innerHTML = '';

            if (data.Search) {

                data.Search.forEach(movie => {

                    movieList.innerHTML += `
                    
                    <div class="movie-card">

                        <img src="${movie.Poster}" alt="${movie.Title}">

                        <h3>${movie.Title}</h3>

                        <p>${movie.Year}</p>

                    </div>

                    `;
                });

            } else {

                movieList.innerHTML = `
                
                <p style="color: white; text-align: center;">
                    Movie not found
                </p>
                
                `;
            }

        });

});