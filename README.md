# Final Project: Movie Watchlist API

This is my final project for Application Development 1: Backened. This RESTful API is designed to provide a centralized location that allows users to:
* Browse and search for movies.
* Add movies to their personal watchlists.
* Track whether they've watched a movie.
* Rate and review movies.
* Organize movies by genre.

A problem people often have is keeping track of the movies they’ve watched, want to watch, or have recommended to others. Additionally, people use different websites, applications, or personal lists to track movies they’ve watched. This API offers a simple solution by being a central hub for users to organize their movies. The target users for this API are movie enthusiasts, television viewers, and people who enjoy organizing their entertainment.

## Postman Documentation
Link: https://ethans-site.docs.buildwithfern.com

## Setup Instructions
### On GitHub:
1. Clone the repository
2. Install dependencies: npm install
3. Set up environment variables in .env
- PORT=3000
- DB_TYPE=sqlite
- DB_NAME=movie.db
4. Setup the database: npm run setup
5. Seed the database: npm run seed
6. start the server: npm start

## API endpoints

### Users
* GET /api/users - Retrieve all users
* GET /api/users/:id - Retrieve a user by ID
* POST /api/users - Create a new user
* PUT /api/users/:id - Update an existing user
* Delete /api/users/:id - Delete a user

Required fields: email, name, password

Response format: User objects contain the user's ID, name, and email. The POST response does not include the password.

### Movies
* GET /api/movies - Retrieve all movies
* GET /api/movies/:id - Retrieve a movie by ID
* POST /api/movies - Create a new movie
* PUT /api/movies/:id - Update an existing movie
* Delete /api/movies/:id - Delete a movie

Required fields: title, genre, director
Optional fields: release year, description

Response format: User objects contain the movie's ID, title, description, genre, release year, and director. 

### Watchlists
* GET /api/Watchlists - Retrieve all Watchlists
* GET /api/Watchlists/:id - Retrieve a Watchlist by ID
* POST /api/Watchlists - Create a new Watchlist
* PUT /api/Watchlists/:id - Update an existing Watchlist
* Delete /api/Watchlists/:id - Delete a Watchlist

Required fields: userId, movieId
Optional fields: status (defaults to unwatched), dataAdded

Response format: Watchlist objects conatin the entry's ID, user ID, movie ID, status, and date added.

### Reviews
* GET /api/Reviews - Retrieve all Reviews
* GET /api/Reviews/:id - Retrieve a Review by ID
* POST /api/Reviews - Create a new Review
* PUT /api/Reviews/:id - Update an existing Review
* Delete /api/Reviews/:id - Delete a Review

Required fields: userId, movieId, writtenReview, dateCreated

Response format: Review objects conatin the review's ID, user ID, movie ID, written review, and creation date.



