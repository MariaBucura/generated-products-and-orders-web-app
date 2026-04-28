import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import {PORT, mongoDBURL} from './config.js';
import router from './routes/authRoute.js';
import cookieParser from 'cookie-parser';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import generatorRouter from './routes/generatorRoutes.js';
import orderRouter from './routes/orderRoute.js';

const app = express();



app.use(cors({
    origin: 'http://localhost:5174',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    console.log(req);
    return res.status(234).send('Wheres that DAMN 4th chaos emerald');
});



app.use('/auth', router);
app.use('/user', userRouter);
app.use('/product', productRouter);
app.use('/generator', generatorRouter);
app.use('/order', orderRouter);

mongoose
    .connect(mongoDBURL, {
        dbName: 'ProductSite',
      })
    .then(()=>{
        console.log('App connected to MongoDB!');
        app.listen(9000, ()=>{
            console.log(`App is listening to port: ${PORT}`);
        });
    })
    .catch((error) =>{
        console.log(error);
    })
