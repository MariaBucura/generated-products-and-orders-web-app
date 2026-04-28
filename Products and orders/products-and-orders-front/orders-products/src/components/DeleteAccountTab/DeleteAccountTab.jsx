import './DeleteAccountTab.css';
import { useAuth } from '../../Context';
import { useState } from 'react';
import axios from 'axios';

const DeleteAccountTab = () => {

    const {user} = useAuth();

    const [error, setError] = useState();

    const handleDeleteAccount = async (e) => {
        e.preventDefault();

        try{
            const response = await axios.delete(`http://localhost:9000/user/${user._id}`, {}, {
                withCredentials: true
            });

            localStorage.clear();

            window.location.href = '/';

        }catch(err){
            setError('Unable to delete account!');
        }
    }

    return(
        <form onSubmit={handleDeleteAccount} className="delete-area">
            <div className="header-text">
                Are you sure you want to delete your account?
            </div>
            <div className="delete-text">
            Deleting your account is permanent and cannot be undone.
            </div>
            <div className="delete-options">
                <button type='submit' className="form-button form-button-spacing">
                    Yes, delete my account
                </button>
            </div>
        </form>
    )
}

export default DeleteAccountTab;