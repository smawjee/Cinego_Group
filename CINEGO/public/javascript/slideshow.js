// https://www.w3schools.com/js/js_api_fetch.asp => fetch() function was implemented from here.
// https://www.w3schools.com/js/js_htmldom_methods.asp => information on dom methods.
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp => resources on event listeners.
// https://www.w3schools.com/Css/css3_2dtransforms.asp?utm_source=chatgpt.com => uses of translteX() function in CSS.

// Almost every function in here is defined from one of the above links, the citations should give a high-level idea of what each function originated from 
// but some subMethods of functions were sourced from either google or other resources which we can't get our hands on.


// We add listeners to the .hbs file which is in HTML format, we add a listener so we can identify if the entire DOM content is finished loading, so we can produce and create our own elements
// within the event listnere we call 'renderSlideshow' function which creates HTML elements added to specific element IDS in the 'hbs' file.

// This should maintian current slide index for both 'new' and 'featured' movies.
let slideIndex = {
    'new-releases': 0,
    'featured-movies': 0
};
// Stores image link and description in sessionStorage which is used throughout the project as long as it's in the same tab.
function setImageLink(link, description){
    sessionStorage.setItem("imageLink", link);
    sessionStorage.setItem("description", description);
}

// Function to render the movie slideshows. 
// This function is used after HTML content is added but before the links.
// The functionality to check whether HTML content is finished rendering is done via adding listeners and checking with DOM API.
function renderSlideshow(slideshowId, movies, section) {
    const slideshowContainer = document.getElementById(slideshowId);
    slideshowContainer.innerHTML = ''; 

    //THis part involves adding elements to html and defining them as HTML with '.innerHTML' function below.
    //Create a container for the image slideshow
    const slidesWrapper = document.createElement('div');
    slidesWrapper.classList.add('SlideShow');
    slideshowContainer.appendChild(slidesWrapper);

    // Render the clickable image nd title for each movie and add it to the slideshow.
    movies.forEach(movie => {
        const slide = document.createElement('div');
        slide.classList.add('slide');
        // Render the page link,image and movie title
        slide.innerHTML = `
        
            <a href="/booking" target="_self">
                <img class="image-sizing" src="${movie.image}" onclick = "setImageLink('${movie.image}',&quot;${movie.description}&quot;)" alt="${movie.title}">
            </a>
            <p>${movie.title}</p>
        `;
        // append each slide to the slides wrapper.
        slidesWrapper.appendChild(slide); 
    });

    



    // Create navigation buttons and attach them for the slideshow.
    const prevButton = document.createElement('button');
    prevButton.classList.add('prev');
    prevButton.innerHTML = '❮';
    prevButton.onclick = () => plusSlides(-4, section); // Move four slides backwards.

    const nextButton = document.createElement('button'); // Move four slides forward.
    nextButton.classList.add('next');
    nextButton.innerHTML = '❯';
    nextButton.onclick = () => plusSlides(4, section);

    slideshowContainer.appendChild(prevButton); // Append the previous button
    slideshowContainer.appendChild(nextButton); // append the next button.
}


// Slide navigation function
function plusSlides(n, section) {
    const slidesWrapper = document.querySelector(`#${section}-slider .SlideShow`);
    const slides = slidesWrapper.querySelectorAll('.slide');

    slideIndex[section] += n;

    // Ensure slide index stays within bounds
    if (slideIndex[section] < 0) {
        slideIndex[section] = 0; // To ensure we dont go past the first slide.
    } else if (slideIndex[section] > slides.length - 4) {
        slideIndex[section] = slides.length - 4; // To ensure we dont go past the last set of slides.
    }

    // Apply css to transform the shift slides horizontally.
    slidesWrapper.style.transform = 'translateX(' + (-slideIndex[section] * 25) + '%)';
}

// Load and render slideshows once the DOM is fully loaded, this is done before image links and other external stuff is added, 
// we need to dynamically produce HTMl elements after the original HTML elements form the .hbs file is done.
document.addEventListener('DOMContentLoaded', function () {
    // Fetch movie data from the JSON file
    fetch('movies.json')
        .then(response => response.json()) // Parse the JSON response
        .then(data => {
            // Extract the array of movies from the fetched data
            const movies = data.movies;

            // Select a subset of movies for the "New Releases" section
            const newReleases = movies.slice(0, 5); // First 5 movies as new releases
            // Use the entire movie list for the "Featured Movies" section
            const featuredMovies = movies;

            // Render the "New Releases" slideshow
            renderSlideshow('new-releases-slider', newReleases, 'new-releases');
            // Render the "Featured Movies" slideshow
            renderSlideshow('featured-movies-slider', featuredMovies, 'featured-movies');
        })
        .catch(error => console.error('Error loading movies:', error)); // Handle any errors during fetching
});
