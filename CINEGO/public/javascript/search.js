// Ensure the DOM is fully loaded before executing the scripts
// https://www.w3schools.com/js/js_api_fetch.asp => fetch() function was implemented from here.
// https://www.w3schools.com/js/js_htmldom_methods.asp => information on dom methods.
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp => resources on event listeners.
document.addEventListener('DOMContentLoaded', function() {
    // Retrieve DOM elements for search input, search button, filter links, and movie cards
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const filterLinks = document.querySelectorAll('.sub-content a');
    const movieCards = document.querySelectorAll('.card');
    
    // Create a new unordered list  for search suggestions and append it to the search section
    const searchSuggestions = document.createElement('ul');
    searchSuggestions.className = 'search-suggestions';
    document.querySelector('.search').appendChild(searchSuggestions);

    // Function to adjust the layout based on the number of visible movie cards
    function updateLayout(visibleCards) {
        const cardsContainer = document.querySelector('.cards');
        cardsContainer.style.justifyContent = (visibleCards <= 3) ? 'space-around' : 'space-between';
    }

    // Function to search for movies based on the user's input in the search field
    function searchMovies() {
        const searchValue = searchInput.value.toLowerCase();
        let visibleCards = 0;

        // Loop through each movie card to check if the movie title includes the search value
        movieCards.forEach(function(card) {
            const movieTitle = card.querySelector('img').alt.toLowerCase();
            if (movieTitle.includes(searchValue)) {
                card.style.display = 'block'; // Show the card if it matches the search criteria
                visibleCards++;
            } else {
                card.style.display = 'none'; // Hide the card if it does not match the search criteria
            }
        });

        // Update the layout based on the number of visible cards
        updateLayout(visibleCards);
    }

    // Function to filter movies by genre
    function filterMovies(genre) {
        let visibleCards = 0;

        // Loop through each movie card to check if the genre matches
        movieCards.forEach(function(card) {
            const cardGenre = card.getAttribute('data-genre').toLowerCase();
            if (genre === 'all' || cardGenre === genre) {
                card.style.display = 'block'; // Show the card if the genre matches or if 'all' is selected
                visibleCards++;
            } else {
                card.style.display = 'none'; // Hide the card if the genre does not match
            }
        });

        // Update the layout based on the number of visible cards
        updateLayout(visibleCards);
    }

    // Add event listener to the search button to trigger the search function
    searchButton.addEventListener('click', searchMovies);

    // Add event listener to the search input to trigger the search function when the Enter key is pressed
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchMovies();
        }
    });

    // Add event listeners to the filter links to filter movies by genre when clicked
    filterLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent the default action of the link
            const genre = link.textContent.trim().toLowerCase();
            filterMovies(genre);

            // Update the active class on the filter links
            filterLinks.forEach(link => link.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Function to update the search suggestions based on the user's input
    function updateSuggestions(searchValue) {
        searchSuggestions.innerHTML = ''; // Clear the current suggestions

        if (searchValue) {
            // Loop through each movie card to check if the movie title includes the search value
            movieCards.forEach(function(card) {
                const movieTitle = card.querySelector('img').alt;
                if (movieTitle.toLowerCase().includes(searchValue)) {
                    // Create a suggestion item and add it to the search suggestions list
                    const suggestionItem = document.createElement('li');
                    suggestionItem.textContent = movieTitle;
                    suggestionItem.addEventListener('click', function() {
                        searchInput.value = movieTitle; // Set the search input value to the selected suggestion
                        searchMovies(); // Trigger the search function
                        searchSuggestions.innerHTML = ''; // Clear the suggestions list
                    });
                    searchSuggestions.appendChild(suggestionItem);
                }
            });
        }
    }

    // Add event listener to the search input to update the suggestions as the user types
    searchInput.addEventListener('input', function() {
        updateSuggestions(searchInput.value.toLowerCase());
    });


    // Add event listener to the reset button to reload the page and reset filters and search
    document.getElementById('reset-button').addEventListener('click', function() {
        window.location.reload(); // Reload the page to reset filters and search input
    });
});
