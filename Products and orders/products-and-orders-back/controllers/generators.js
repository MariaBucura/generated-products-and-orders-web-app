import { Product } from "../models/Product.js";
import { User } from "../models/User.js";
import { faker } from '@faker-js/faker';
import { Order } from "../models/Order.js";
import bcrypt from 'bcryptjs';

export async function generateOrderItem(req, res) {
    const { totalCount = 10000, batchSize = 500 } = req.body;
    const products = await Product.find({});
    const users = await User.find({});
    try {
        for (let i = 0; i < totalCount; i += batchSize) {
            const batch = [];
            for (let j = 0; j < batchSize && i + j < totalCount; j++) {
                const orderItems = [];
                const user = faker.helpers.arrayElement(users);
                const itemNum = Math.floor(Math.random() * 4) + 1;
                const selectedProducts = faker.helpers.shuffle(products).slice(0, itemNum);

                let total = 0;

                for (const product of selectedProducts) {
                    const quantity = Math.floor(Math.random() * 5) + 1;
                    orderItems.push({
                        productId: product._id,
                        quantity: quantity
                    });
                    product.timesBought += quantity;
                    await Product.updateOne(
                        { _id: product._id },
                        { $inc: { timesBought: quantity } }
                    );
                    total = total + product.price * quantity;
                }

                batch.push(new Order({
                    userEmail: user.email,
                    ordersItems: orderItems,
                    total: total,
                    createdAt: faker.date.past()
                }));
            }
            await Order.insertMany(batch, { ordered: false });
        }
        res.status(200).json({ message: 'Orders added successfully!' });
    } catch (err) {
        res.status(500).json({ error: `${err}` });
    }
}


export async function generateProducts(req, res) {
    const { totalCount = 10000, batchSize = 500 } = req.body;
    try {
        for (let i = 0; i < totalCount; i += batchSize) {
            const batch = []
            for (let j = 0; j < batchSize && i + j < totalCount; j++) {
                batch.push({
                    name: faker.commerce.productName(),
                    price: parseFloat(faker.commerce.price())
                })
            }

            await Product.insertMany(batch, { ordered: false });
        }
        res.status(200).json({ message: 'Products added successfully!' });
    } catch (err) {
        res.status(500).json({ error: `${err}` });
    }
}

export async function generateUsers(req, res) {
    const { totalCount = 10000, batchSize = 500 } = req.body;
    const password = "password123";
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    try {
        for (let i = 0; i < totalCount; i += batchSize) {
            const batch = []
            for (let j = 0; j < batchSize && i + j < totalCount; j++) {
                const email = `user${i + j}@example.com`;
                console.log(email);

                batch.push({
                    firstName: faker.person.firstName(),
                    lastName: faker.person.lastName(),
                    email: email,
                    password: hashedPassword,
                    isAdmin: faker.datatype.boolean(),
                    createdAt: faker.date.past()
                })

            }

            await User.insertMany(batch, { ordered: false });
        }
        res.status(200).json({ message: 'Users created successfully!' });

    } catch (err) {
        res.status(500).json({ error: `${err}` });
    }
}