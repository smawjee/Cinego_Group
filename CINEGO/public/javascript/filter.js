// https://www.w3schools.com/js/js_api_fetch.asp => fetch() function was implemented from here.
// https://www.w3schools.com/js/js_htmldom_methods.asp => information on dom methods.
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp => resources on event listeners.
// https://www.w3schools.com/howto/howto_js_slideshow.asp?utm_source=chatgpt.com => intro on s static slideshow, which explains the HTML code in renderMovies() function.

// Set image file link and movie's description on sessionStorage so it can be used on multiple platforms.
function setImageLink(link, description){
    sessionStorage.setItem("imageLink", link);
    sessionStorage.setItem("description", description);
}

document.addEventListener('DOMContentLoaded', function () {
    const filterLinks = document.querySelectorAll('.sub-content a');
    const movieCardsContainer = document.getElementById('movie-cards');
    const noResultsMessage = document.getElementById('no-results');
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    let selectedGenre = null;
    let selectedLanguage = null;
    let selectedAgeRating = null;
    let movieData = { movies: [] };


    // Steps to render movies is to first fetch the file containing information on movies in movies.json file in public folder then
    // use JSON's element fetching syntax to insert those values into new HTML elements.

    // Fetch the movies from the JSON file
    fetch('movies.json')
        .then(response => response.json())
        .then(data => {
            movieData = data;
            renderMovies(movieData.movies); // Initial rendering of all movies
        })
        .catch(error => console.error('Error loading movies:', error));


        // this function creates a new 'div' element for each movie with respective forms and information on movies, 
        function renderMovies(filteredMovies) {
            movieCardsContainer.innerHTML = '';
            if (filteredMovies.length === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
                filteredMovies.forEach(movie => {
                    const card = document.createElement('div');
                    card.classList.add('card');
                    card.innerHTML = `
                        <a href="/booking"  onclick = "setImageLink('${movie.image}',&quot;${movie.description}&quot;)">
                            <img src="${movie.image}" alt="${movie.title}" class="movie-image">
                            <div class="overlay">
                                <div class="age-rating">
                                    <img src="${movie.ageRatingIcon}" alt="${movie.ageRating}">
                                </div>
                                <p class="movie-title">${movie.title}</p>
                                <p class="description">
                                    <strong>Genre:</strong> ${movie.genre}<br>
                                    <strong>Language:</strong> ${movie.language}<br>
                                    <strong>Duration:</strong> ${movie.duration}<br>
                                    <strong>Director:</strong> ${movie.director}<br>
                                    <strong>Cast:</strong> ${movie.cast}<br>
                                    <strong>Description:</strong> ${movie.description}
                                </p>
                                <button class="book-now-btn">Book Now</button>
                            </div>
                        </a>
                    `;
                    movieCardsContainer.appendChild(card);
                });
            }
        }
        


    // Handle filter selection (toggle on/off)
    filterLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const genre = e.target.getAttribute('data-genre');
            const language = e.target.getAttribute('data-language');
            const ageRating = e.target.getAttribute('data-age-rating');
            const filterValue = e.target.innerText;

            if (genre) {
                toggleFilter('genre', filterValue, genre);
            } else if (language) {
                toggleFilter('language', filterValue, language);
            } else if (ageRating) {
                toggleFilter('age-rating', filterValue, ageRating);
            }

            applyFilters();
        });
    });

    // Toggle filter state and reset others if needed
    function toggleFilter(filterType, filterValue, filterKey) {
        if (filterType === 'genre') {
            if (selectedGenre === filterKey) {
                selectedGenre = null; // Reset if already selected
            } else {
                selectedGenre = filterKey;
                selectedLanguage = null;  // Reset language
                selectedAgeRating = null; // Reset age rating
            }
        } else if (filterType === 'language') {
            if (selectedLanguage === filterKey) {
                selectedLanguage = null; // Reset if already selected
            } else {
                selectedLanguage = filterKey;
                selectedGenre = null;     // Reset genre
                selectedAgeRating = null; // Reset age rating
            }
        } else if (filterType === 'age-rating') {
            if (selectedAgeRating === filterKey) {
                selectedAgeRating = null; // Reset if already selected
            } else {
                selectedAgeRating = filterKey;
                selectedGenre = null;    // Reset genre
                selectedLanguage = null; // Reset language
            }
        }

        // Update button text and highlight selected filter
        updateButton();
        highlightSelectedFilter(filterType, filterValue);
    }

    // Update the button text based on selected filters
    function updateButton() {
        const button = document.querySelector('.filter .button');
        let filterText = 'Filter';

        if (selectedGenre) {
            filterText = `Genre: ${selectedGenre}`;
        } else if (selectedLanguage) {
            filterText = `Language: ${selectedLanguage}`;
        } else if (selectedAgeRating) {
            filterText = `Age Rating: ${selectedAgeRating}`;
        }

        button.innerHTML = filterText;
    }

    // Highlight selected filter by adding a class
    function highlightSelectedFilter(filterType, filterValue) {
        const filterElements = document.querySelectorAll('.sub-content a');
        filterElements.forEach(element => {
            if (filterType === 'genre' && element.getAttribute('data-genre') === filterValue) {
                element.classList.add('selected');
            } else if (filterType === 'language' && element.getAttribute('data-language') === filterValue) {
                element.classList.add('selected');
            } else if (filterType === 'age-rating' && element.getAttribute('data-age-rating') === filterValue) {
                element.classList.add('selected');
            } else {
                element.classList.remove('selected');
            }
        });
    }

    // Apply the selected filters and render the filtered movies
    function applyFilters() {
        let filteredMovies = movieData.movies;

        // Apply genre filter
        if (selectedGenre) {
            filteredMovies = filteredMovies.filter(movie => movie.genre.includes(selectedGenre));
        }

        // Apply language filter
        if (selectedLanguage) {
            filteredMovies = filteredMovies.filter(movie => movie.language === selectedLanguage);
        }

        // Apply age rating filter
        if (selectedAgeRating) {
            filteredMovies = filteredMovies.filter(movie => movie.ageRating === selectedAgeRating);
        }

        // Render the filtered movies
        renderMovies(filteredMovies);
    }

    // Handle search input and button click
    searchButton.addEventListener('click', function () {
        const query = searchInput.value.trim().toLowerCase();
        const filteredMovies = movieData.movies.filter(movie => {
            return (
                movie.title.toLowerCase().includes(query) ||
                movie.description.toLowerCase().includes(query)
            );
        });
        renderMovies(filteredMovies);
    });

    // Handle search input keyup event to live search
    searchInput.addEventListener('keyup', function () {
        const query = searchInput.value.trim().toLowerCase();
        const filteredMovies = movieData.movies.filter(movie => {
            return (
                movie.title.toLowerCase().includes(query) ||
                movie.description.toLowerCase().includes(query)
            );
        });
        renderMovies(filteredMovies);
    });
});

// Function to reset filters
function resetFilters() {
    selectedGenre = null;
    selectedLanguage = null;
    selectedAgeRating = null;

    // Update button text and remove highlight
    updateButton();
    const filterElements = document.querySelectorAll('.sub-content a');
    filterElements.forEach(element => {
        element.classList.remove('selected');
    });
}
