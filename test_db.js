require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/productModel');

const testDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected successfully');
        const products = await Product.find({});
        console.log('Products found:', products.length);
        console.log(products);
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

testDb();
