import { User } from "../models/User.js";
import bcrypt from 'bcryptjs';

export async function getUser(request, response){
    const user = await User.findById(request.params.id);
    response.status(200).json(user);
}

export async function getUsers(request, response){
    const users = await User.find();
    response.status(200).json(users);
}

export async function updateName(request, response){
    const {firstName, lastName} = request.body;

    try{
        const userToUpdate = await User.findById(request.params.id);
        if(firstName){
            userToUpdate.firstName = firstName;
        }
        if(lastName){
            userToUpdate.lastName = lastName;
        }
        await userToUpdate.save();
        response.status(201).json({message: 'Account updated successfully!'});
    }catch(err){
        response.status(500).json({error: 'Internal server error'});
    }
}

export async function updatePassword(request, response){
    const {oldPassword, newPassword} = request.body;
    try{
        const userToUpdate = await User.findById(request.params.id);
        const hashPassword = await bcrypt.compare(oldPassword, userToUpdate.password);
        if(!hashPassword){
            return response.status(400).json({error: 'Incorrect password'});
        }


        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

        userToUpdate.password = hashedPassword;

        await userToUpdate.save();

        response.status(200).json({message: 'Password updated successfully!'});

    }catch(err){
        response.status(500).json({error: 'Unable to update password'});
    }
}

export async function deleteUser(request, response){
    try{
        const token = request.cookies.token;
        if (token) {
            response.clearCookie('token');
        }
        await User.findByIdAndDelete(request.params.id);
        response.status(201).json({message: 'Account deleted successfully!'});
    }catch(err){
        response.status(500).json({error: 'Failed to delete user'});
    }
}