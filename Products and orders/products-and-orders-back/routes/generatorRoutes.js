import express from 'express'
import { generateOrderItem, generateProducts, generateUsers } from '../controllers/generators.js';

const generatorRouter = express.Router();

generatorRouter.post('/users', generateUsers);
generatorRouter.post('/products', generateProducts);
generatorRouter.post('/orders', generateOrderItem);

export default generatorRouter;