require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/userModel');
const connectDB = require('./config/db');

const importData = async () => {
  try {
    await connectDB();

    await User.deleteMany({ email: 'admin@luxejewelry.com' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = new User({
        name: 'Admin User',
        email: 'admin@luxejewelry.com',
        password: hashedPassword,
        role: 'admin',
    });

    await adminUser.save();

    console.log('Admin User Ready!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
