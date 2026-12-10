const bcrypt = require('bcryptjs');
const { db, User, Movie, Watchlist, Reviews } = require('./setup');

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
                //role: 'admin'
            },
            {
                name: 'Sarah Johnson',
                email: 'sarah@example.com',
                password: hashedPassword,
                //role: 'fan'
            },
            {
                name: 'Michael Smith',
                email: 'michael@example.com',
                password: hashedPassword,
                //role: 'fan'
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

        // Create sample watchlist entries
         await Watchlist.bulkCreate([
            {
                userId: users[0].id,
                movieId: movies[0].id,
                status: 'watched',
                dateAdded: new Date('2026-01-10')
            },
            {
                userId: users[0].id,
                movieId: movies[2].id,
                status: 'unwatched',
                dateAdded: new Date('2026-01-12')
            },
            {
                userId: users[1].id,
                movieId: movies[1].id,
                status: 'watched',
                dateAdded: new Date('2026-02-05')
            },
            {
                userId: users[1].id,
                movieId: movies[3].id,
                status: 'unwatched',
                dateAdded: new Date('2026-02-08')
            },
            {
                userId: users[2].id,
                movieId: movies[4].id,
                status: 'watched',
                dateAdded: new Date('2026-03-01')
            },
            {
                userId: users[2].id,
                movieId: movies[5].id,
                status: 'unwatched',
                dateAdded: new Date('2026-03-03')
            }
        ]);

        // Create sample reviews
        await Reviews.bulkCreate([
            {
                userId: users[0].id,
                movieId: movies[0].id,
                writtenReview: 'A classic science fiction movie with an unforgettable story.',
                dateCreated: new Date('2026-01-15')
            },
            {
                userId: users[0].id,
                movieId: movies[2].id,
                writtenReview: 'An incredible movie with impressive visuals and an emotional story.',
                dateCreated: new Date('2026-01-20')
            },
            {
                userId: users[1].id,
                movieId: movies[1].id,
                writtenReview: 'One of the best superhero movies ever made.',
                dateCreated: new Date('2026-02-10')
            },
            {
                userId: users[1].id,
                movieId: movies[3].id,
                writtenReview: 'A fantastic adventure movie that still holds up.',
                dateCreated: new Date('2026-02-12')
            },
            {
                userId: users[2].id,
                movieId: movies[4].id,
                writtenReview: 'A great fantasy movie with excellent world building.',
                dateCreated: new Date('2026-03-05')
            }
        ]);


        console.log('Database seeded successfully!');
        console.log('Sample users created:');
        console.log('- ethan@example.com (Admin)');
        console.log('- sarah@example.com (Fan)');
        console.log('- michael@example.com (Fan)');
        console.log('All passwords: password123');
        
   } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await db.close();
    }
}

seedDatabase();

