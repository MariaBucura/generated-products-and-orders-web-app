import express from 'express'
import { addOrderDiscount, createOrder, getOrder, getOrderNumByDate, getUserOrders } from '../controllers/orderController.js';

const orderRouter = express.Router();

orderRouter.get('/get/:id', getOrder);
orderRouter.post('/add', createOrder);
orderRouter.post('/email', getUserOrders);
orderRouter.put('/discount', addOrderDiscount);
orderRouter.post('/date', getOrderNumByDate);


export default orderRouter;