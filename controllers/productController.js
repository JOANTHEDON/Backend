const Product = require('../models/productModel');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        console.log('Fetching products from DB...');
        const products = await Product.find({});
        console.log(`Successfully fetched ${products.length} products`);
        res.json(products);
    } catch (error) {
        console.error('Error in getProducts:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
    try {
        const { name, price, description, images, category, stock, material, weight, tryOnImage, tryOnImageLeft, tryOnImageRight } = req.body;

        const product = new Product({
            name: name || 'Sample name',
            price: price || 0,
            user: req.user._id,
            images: images && images.length > 0 ? images : ['/images/sample.jpg'],
            category: category || 'Necklaces',
            stock: stock || 0,
            description: description || 'Sample description',
            material,
            weight,
            tryOnImage,
            tryOnImageLeft,
            tryOnImageRight
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            images,
            category,
            stock,
            material,
            weight,
            tryOnImage,
            tryOnImageLeft,
            tryOnImageRight
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = name || product.name;
            product.price = price || product.price;
            product.description = description || product.description;
            product.images = images || product.images;
            product.category = category || product.category;
            product.stock = stock || product.stock;
            product.material = material !== undefined ? material : product.material;
            product.weight = weight !== undefined ? weight : product.weight;
            
            product.tryOnImage = tryOnImage !== undefined ? tryOnImage : product.tryOnImage;
            product.tryOnImageLeft = tryOnImageLeft !== undefined ? tryOnImageLeft : product.tryOnImageLeft;
            product.tryOnImageRight = tryOnImageRight !== undefined ? tryOnImageRight : product.tryOnImageRight;

            console.log('--- Updating Product ---');
            console.log('ID:', product._id);
            console.log('tryOnImage:', product.tryOnImage);
            console.log('tryOnImageLeft:', product.tryOnImageLeft);
            console.log('tryOnImageRight:', product.tryOnImageRight);
            console.log('------------------------');

            const updatedProduct = await product.save();
            console.log('--- Save Confirmed ---');
            console.log('Saved Product Name:', updatedProduct.name);
            console.log('Saved tryOnImageLeft:', updatedProduct.tryOnImageLeft);
            console.log('Saved tryOnImageRight:', updatedProduct.tryOnImageRight);
            console.log('----------------------');
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
