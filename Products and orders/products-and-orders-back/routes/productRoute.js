import express from 'express'
import { createProduct, deleteProduct, getfirst10BoughtProducts, getProduct, getProducts, updateProduct } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.post('/add', createProduct);
productRouter.get('/:id', getProduct);
productRouter.get('/all/products', getProducts);
productRouter.put('/name/:id', updateProduct);
productRouter.delete('/:id', deleteProduct);
productRouter.get('/get/mostbought', getfirst10BoughtProducts);

export default productRouter;