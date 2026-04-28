import mongoose, { mongo } from 'mongoose';
import { type } from 'os';

const userSchema = mongoose.Schema(
    {
        firstName: {
            type: String
        },
        lastName: {
            type: String
        },
        email: {
            type: String,
            required: true
        },
        password: {
            type: String,
            required: true
        },
        orders: {
            type: [mongoose.Schema.Types.ObjectId],
        },
        isAdmin: {
            type: Boolean,
            default: false
        }
        
    },
    {
        timestamps: true
    }
);


export const User = mongoose.model('User', userSchema);