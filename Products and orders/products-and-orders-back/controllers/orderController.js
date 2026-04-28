import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

export async function getOrder(request, response) {
    try {
        const order = await Order.findById(request.params.id);
        response.status(200).json(order);
    } catch (err) {
        response.status(500).json({ error: 'Couldn\'t get order!' });
    }

}

export async function getUserOrders(request, response) {
    const { email } = request.body;
    try {
        const orders = await Order.find({ userEmail: email });
        if (orders.length === 0) {
            return response.status(400).json({ message: "Orders not found!" });
        }
        response.status(200).json(orders);
    } catch (err) {
        response.status(500).json({ error: 'Unable to get orders!' });
    }
}

export async function createOrder(request, response) {
    const { email, orderItems, total } = request.body;
    try {
        const newOrder = new Order();
        newOrder.userEmail = email;
        orderItems.forEach(async (item) => {
            newOrder.ordersItems.push({
                productId: item.id,
                quantity: item.quantity
            });
            const product = await Product.findById(item.id);
            product.timesBought = product.timesBought + item.quantity;
            await product.save();
        });
        newOrder.total = total;

        await newOrder.save();
        response.status(200).json({ message: 'Order created!' });
    } catch (err) {
        response.status(500).json({ error: "Unable to add order!" });
    }
}

export async function getOrderNumByDate(request, response) {
    const { date } = request.body;
    try {
        const targetDate = new Date(date);

        const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

        const orders = await Order.find({
            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        response.status(200).json(orders.length);
    } catch (err) {
        response.status(500).json({ error: "Internal server error" });
    }
}

export async function addOrderDiscount(request, response) {
    const { email, discount } = request.body;

    const discountPercent = parseFloat(discount);
    if (isNaN(discountPercent) || discountPercent <= 0 || discountPercent > 100) {
        return response.status(400).json({ error: 'Invalid discount value. Must be between 0 and 100.' });
    }

    try {
        const orders = await Order.find({ userEmail: email });
        orders.forEach(async (order) => {
            const discountMultiplier = 1 - discountPercent / 100;
            console.log(order.total);
            order.total = order.total * discountMultiplier;
            order.discount = discount;
            console.log(order.total);
            await order.save();
        });

        response.status(200).json(orders);
    } catch (err) {
        response.status(500).json({ error: 'Unable to update orders!' });
    }
}