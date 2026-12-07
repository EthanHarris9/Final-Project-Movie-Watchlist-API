const bcrypt = require('bcryptjs');
const { db, User, Project, Task } = require('./setup');

async function seedDatabase() {
    try {
        // Force sync to reset database
        await db.sync({ force: true });
        console.log('Database reset successfully.');

        // Create sample users
        const hashedPassword = await bcrypt.hash('password123', 10);
        
        const users = await User.bulkCreate([
            {
                name: 'Ethan Harris',
                email: 'ethan@example.com',
                password: hashedPassword,
                role: 'admin'
            },
            {
                name: 'Sarah Johnson',
                email: 'sarah@example.com',
                password: hashedPassword,
                role: 'fan'
            },
            {
                name: 'Michael Smith',
                email: 'michael@example.com',
                password: hashedPassword,
                role: 'fan'
            }
        ]);

        // Create sample movies
        const movies = await Movie.bulkCreate([
            {
                title: 'Star Wars: A New Hope',
                description: 'A young farm boy joins a rebellion against an evil empire.',
                genre: 'Science Fiction',
                releaseYear: 1977,
                director: 'George Lucas'
            },
            {
                title: 'The Dark Knight',
                description: 'Batman faces a criminal mastermind known as the Joker.',
                genre: 'Action',
                releaseYear: 2008,
                director: 'Christopher Nolan'
            },
            {
                title: 'Interstellar',
                description: 'A group of astronauts travels through a wormhole to find a new home for humanity.',
                genre: 'Science Fiction',
                releaseYear: 2014,
                director: 'Christopher Nolan'
            },
            {
                title: 'Jurassic Park',
                description: 'Scientists create a theme park featuring genetically recreated dinosaurs.',
                genre: 'Adventure',
                releaseYear: 1993,
                director: 'Steven Spielberg'
            },
            {
                title: 'The Lord of the Rings: The Fellowship of the Ring',
                description: 'A hobbit begins a dangerous journey to destroy a powerful ring.',
                genre: 'Fantasy',
                releaseYear: 2001,
                director: 'Peter Jackson'
            },
            {
                title: 'Spider-Man: Into the Spider-Verse',
                description: 'A teenager discovers a multiverse of Spider-People.',
                genre: 'Animation',
                releaseYear: 2018,
                director: 'Bob Persichetti'
            }
        ]);

        


    ]);

