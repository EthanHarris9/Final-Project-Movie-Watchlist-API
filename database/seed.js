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


    ]);

