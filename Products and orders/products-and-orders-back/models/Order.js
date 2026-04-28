import mongoose from 'mongoose';

const orderSchema = mongoose.Schema(
    {
        userEmail: {
            type: String,
        },
        ordersItems: [{
            productId: {
                type: String
            },
            quantity: {
                type: Number
            }
        }
        ]
        ,
        total: {
            type: Number
        },
        discount: {
            type: Number
        }
        
    },
    {
        timestamps: true
    }
);

export const Order = mongoose.model('Order', orderSchema);