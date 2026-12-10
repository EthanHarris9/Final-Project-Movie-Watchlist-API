// Importing packages and modules
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, User, Movie, Watchlist, Reviews } = require('./database/setup');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const { body, validationResult } = require('express-validator');

// Middleware
app.use(express.json());

// Custom middleware function for validation
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);

    return res.status(400).json({
      error: 'Validation Failed',
      messages: errorMessages
    });
  }

  next();
};

// Custom middleware function for logging
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

  next(); // Passing the control to the next middleware
}

app.use(requestLogger);


// validation rules for movie inputs
const movieValidation = [
  body('title')
    .notEmpty()
    .withMessage('movie title is required'),

  body('description')
    .optional(),

  body('director')
    .notEmpty()
    .withMessage('director name is required'),

  body('genre')
    .notEmpty()
    .withMessage('genre is required'),

  body('releaseYear')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('year must be a whole number greater than 0')
    .toInt(),

];

// Test database connection
async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

testConnection();


//  ROUTES

// User Routes 
/*
// GET /api/users/profile - Get current user profile
app.get('/api/users/profile', async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: ['id', 'name', 'email'] // Don't return password
        });
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        res.json(user);
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ error: 'Failed to fetch user profile' });
    }
});
*/

// GET /api/users - Get all users
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email'] // Don't return passwords
        });
        
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const users = await User.findByPk(req.params.id, {
            attributes: ['id', 'name', 'email']
        });
        
        if (!users) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        res.json(users);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});

// POST /api/users - Create new user
app.post('/api/users', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        
        res.status(201).json({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        });
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

// PUT /api/users/:id - Update existing user
app.put('/api/users/:id', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const updatedData = { name, email };

        if (password) {
            updatedData.password = await bcrypt.hash(password, 10);
        }
        
        const [updatedRowsCount] = await User.update(
            updatedData,
            { where: { id: req.params.id } }
        );
        
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        const updatedUser = await User.findByPk(req.params.id);
        res.json({
            id: updatedUser.id,
            name: updatedUser.name,
            email: updatedUser.email
        });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Failed to update user' });
    }
});

// DELETE /api/users/:id - Delete user
app.delete('/api/users/:id', async (req, res) => {
    try {
        const deletedRowsCount = await User.destroy({
            where: { id: req.params.id }
        });
        
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
});

// Movie Routes

// GET /api/movies - Get all movies
app.get('/api/movies', async (req, res) => {
    try {
        const movies = await Movie.findAll();
        res.json(movies);
    } catch (error) {
        console.error('Error fetching movies:', error);
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// GET /api/movies/:id - Get movie by ID
app.get('/api/movies/:id', async (req, res) => {
    try {
        const movie = await Movie.findByPk(req.params.id);
        
        if (!movie) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        
        res.json(movie);
    } catch (error) {
        console.error('Error fetching movie:', error);
        res.status(500).json({ error: 'Failed to fetch movie' });
    }
});

// POST /api/movies - Create new movie
app.post('/api/movies', movieValidation, handleValidationErrors, async (req, res) => {
    try {
        const { title, description, genre, releaseYear, director } = req.body;
        
        const newMovie = await Movie.create({
            title,
            description,
            genre,
            releaseYear,
            director,
        });
        
        res.status(201).json(newMovie);
    } catch (error) {
        console.error('Error creating movie:', error);
        res.status(500).json({ error: 'Failed to create movie' });
    }
});

// PUT /api/movies/:id - Update existing movie
app.put('/api/movies/:id', movieValidation, handleValidationErrors, async (req, res) => {
    try {
        const { title, description, genre, releaseYear, director } = req.body;
        
        const [updatedRowsCount] = await Movie.update(
            { title, description, genre, releaseYear, director },
            { where: { id: req.params.id } }
        );
        
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        
        const updatedMovie = await Movie.findByPk(req.params.id);
        res.json(updatedMovie);
    } catch (error) {
        console.error('Error updating movie:', error);
        res.status(500).json({ error: 'Failed to update movie' });
    }
});

// DELETE /api/movies/:id - Delete movie
app.delete('/api/movies/:id', async (req, res) => {
    try {
        const deletedRowsCount = await Movie.destroy({
            where: { id: req.params.id }
        });
        
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        
        res.json({ message: 'Movie deleted successfully' });
    } catch (error) {
        console.error('Error deleting movie:', error);
        res.status(500).json({ error: 'Failed to delete movie' });
    }
});

// Watchlist Routes

// GET /api/watchlists - Get all Watchlists
app.get('/api/watchlists', async (req, res) => {
    try {
        const watchlists = await Watchlist.findAll();
        res.json(watchlists);
    } catch (error) {
        console.error('Error fetching watchlists:', error);
        res.status(500).json({ error: 'Failed to fetch watchlists' });
    }
});

// GET /api/watchlists/:id - Get watchlist by ID
app.get('/api/watchlists/:id', async (req, res) => {
    try {
        const watchlist = await Watchlist.findByPk(req.params.id);
        
        if (!watchlist) {
            return res.status(404).json({ error: 'Watchlist not found' });
        }
        
        res.json(watchlist);
    } catch (error) {
        console.error('Error fetching watchlist:', error);
        res.status(500).json({ error: 'Failed to fetch watchlist' });
    }
});

// POST /api/watchlists - Create new watchlist
app.post('/api/watchlists', async (req, res) => {
    try {
        const { userId, movieId, status, dateAdded } = req.body;
        
        const newWatchlist = await Watchlist.create({
            userId,
            movieId,
            status,
            dateAdded
        });
        
        res.status(201).json(newWatchlist);
    } catch (error) {
        console.error('Error creating watchlist:', error);
        res.status(500).json({ error: 'Failed to create watchlist' });
    }
});

// PUT /api/watchlists/:id - Update existing watchlist
app.put('/api/watchlists/:id', async (req, res) => {
    try {
        const { movieId, status, dateAdded } = req.body;
        
        const [updatedRowsCount] = await Watchlist.update(
            { movieId, status, dateAdded },
            { where: { id: req.params.id } }
        );
        
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'Watchlist not found' });
        }
        
        const updatedWatchlist = await Watchlist.findByPk(req.params.id);
        res.json(updatedWatchlist);
    } catch (error) {
        console.error('Error updating watchlist:', error);
        res.status(500).json({ error: 'Failed to update watchlist' });
    }
});

// DELETE /api/watchlists/:id - Delete watchlist
app.delete('/api/watchlists/:id', async (req, res) => {
    try {
        const deletedRowsCount = await Watchlist.destroy({
            where: { id: req.params.id }
        });
        
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'Watchlist not found' });
        }
        
        res.json({ message: 'Watchlist deleted successfully' });
    } catch (error) {
        console.error('Error deleting watchlist:', error);
        res.status(500).json({ error: 'Failed to delete watchlist' });
    }
});

// Review Routes

// GET /api/reviews - Get all reviews
app.get('/api/reviews', async (req, res) => {
    try {
        const reviews = await Reviews.findAll();
        res.json(reviews);
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
});

// GET /api/reviews/:id - Get review by ID
app.get('/api/reviews/:id', async (req, res) => {
    try {
        const review = await Reviews.findByPk(req.params.id);
        
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        
        res.json(review);
    } catch (error) {
        console.error('Error fetching review:', error);
        res.status(500).json({ error: 'Failed to fetch review' });
    }
});

// POST /api/reviews - Create new review
app.post('/api/reviews', async (req, res) => {
    try {
        const { userId, movieId, writtenReview, dateCreated } = req.body;
        
        const newReview = await Reviews.create({
            userId,
            movieId,
            writtenReview,
            dateCreated
        });
        
        res.status(201).json(newReview);
    } catch (error) {
        console.error('Error creating review:', error);
        res.status(500).json({ error: 'Failed to create review' });
    }
});

// PUT /api/reviews/:id - Update existing reviews
app.put('/api/reviews/:id', async (req, res) => {
    try {
        const { movieId, writtenReview, dateCreated } = req.body;
        
        const [updatedRowsCount] = await Reviews.update(
            { movieId, writtenReview, dateCreated },
            { where: { id: req.params.id } }
        );
        
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'review not found' });
        }
        
        const updatedReview = await Reviews.findByPk(req.params.id);
        res.json(updatedReview);
    } catch (error) {
        console.error('Error updating review:', error);
        res.status(500).json({ error: 'Failed to update review' });
    }
});

// DELETE /api/reviews/:id - Delete reviews
app.delete('/api/reviews/:id', async (req, res) => {
    try {
        const deletedRowsCount = await Reviews.destroy({
            where: { id: req.params.id }
        });
        
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'review not found' });
        }
        
        res.json({ message: 'review deleted successfully' });
    } catch (error) {
        console.error('Error deleting review:', error);
        res.status(500).json({ error: 'Failed to delete review' });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        message: `${req.method} ${req.path} is not a valid endpoint`
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Export app for testing
module.exports = app;

// Only start the server when running directly, not when testing
if (require.main === module) {
    app.listen(PORT, () => {
    console.log(`Book API server running at http://localhost:${PORT}`);
});
}