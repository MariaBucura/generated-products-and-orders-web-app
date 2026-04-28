import { useState } from 'react';
import './AccountOptions.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context';

const AccountOptions = () => {

    const [error, setError] = useState();
    const navigate = useNavigate();

    const { user } = useAuth();

    const handleLogout = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post('http://localhost:9000/auth/logout', {}, {
                withCredentials: true
            });

            localStorage.clear();

            window.location.href = '/';

        } catch (error) {
            setError('Unable to log out!');
        }
    }

    if(!user){
        return(
            <div className="options-container">
                <p>
                    Loading user data..
                </p>
            </div>
        )
    }

    return (
        <div className="options-container">
            <div className="account-header">
                {user.firstName ? <div className="header-text">
                    Welcome, {user.firstName}!
                </div> :<div className="header-text">
                    Welcome!
                </div>}
            </div>

            <div className="account-buttons">
                <div onClick={() => navigate('/account')} className="options-button">
                    Dashboard
                </div>
                <div onClick={() => navigate('/orders')} className="options-button">
                    Orders
                </div>
                <div onClick={() => navigate('/settings')} className="options-button">
                    Settings
                </div>
                {user.isAdmin &&
                    <div>
                        <div onClick={() => navigate('/addproduct')} className="options-button">
                        Add product
                    </div>
                    <div onClick={() => navigate('/discount')} className="options-button">
                        Apply discount
                    </div>
                        </div>}
                <form onSubmit={handleLogout} >
                    <button type='submit' className="options-button log-out-btn">
                        Log out
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AccountOptions;