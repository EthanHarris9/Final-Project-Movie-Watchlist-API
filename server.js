// Importing packages and modules
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, User, Movie, Watchlist, Reviews } = require('./database/setup');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const { body, validationResult } = require('express-validator');

//  ROUTES

// User Routes 

// GET /api/users/profile - Get current user profile
app.get('/api/users/profile', requireAuth, async (req, res) => {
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

// GET /api/users - Get all users
app.get('/api/users', requireAuth, async (req, res) => {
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

// POST /api/users - Create new movie
app.post('/api/users', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const newUser = await User.create({
            name,
            email,
            password,
            userId: req.user.id
        });
        
        res.status(201).json(newUser);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

// PUT /api/users/:id - Update existing user
app.put('/api/users/:id', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const [updatedRowsCount] = await User.update(
            { name, email, password },
            { where: { id: req.params.id } }
        );
        
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        const updatedUser = await User.findByPk(req.params.id);
        res.json(updatedUser);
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
app.get('/api/movies', requireAuth, async (req, res) => {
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
app.post('/api/movies', async (req, res) => {
    try {
        const { title, description, genre, releaseYear, director } = req.body;
        
        const newMovie = await Movie.create({
            title,
            description,
            genre,
            releaseYear,
            director,
            userId: req.user.id
        });
        
        res.status(201).json(newMovie);
    } catch (error) {
        console.error('Error creating movie:', error);
        res.status(500).json({ error: 'Failed to create movie' });
    }
});

// PUT /api/movies/:id - Update existing movie
app.put('/api/movies/:id', async (req, res) => {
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
