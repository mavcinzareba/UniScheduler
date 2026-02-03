const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const seedUsers = async () => {
    const users = [
        {
            name: 'Student',
            email: 'marcin@test.com',
            password: 'marcin123',
            role: 'student'
        },
        {
            name: 'Admin',
            email: 'admin@uni.edu',
            password: 'adminpassword123',
            role: 'admin'
        },
        {
            name: 'Wykładowca',
            email: 'profesor@uni.edu',
            password: 'profpassword123',
            role: 'lecturer'
        }
    ];

    try {
        for (const userData of users) {
            const userExists = await User.findOne({ email: userData.email });

            if (!userExists) {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(userData.password, salt);

                await User.create({
                    name: userData.name,
                    email: userData.email,
                    password: hashedPassword,
                    role: userData.role
                });
                console.log(`User ${userData.name} created`);
            } else {
                console.log(`User ${userData.name} already exists`);
            }
        }
    } catch (error) {
        console.error(`Error seeding users: ${error.message}`);
    }
};

module.exports = seedUsers;
