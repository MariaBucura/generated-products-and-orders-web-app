import './Navbar.css'
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

import { useAuth } from '../../Context.jsx'
import { useEffect } from 'react';

const Navbar = () => {
    const navigate = useNavigate();

    const { user } = useAuth();
    const [cart, setCart] = useState(() => {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        });

    useEffect(() => {
        console.log(user);
    }, [])

    return (
        <div className="navbar">
            <div onClick={() => navigate('/')} className="nav-button">
                Home
            </div>
            {user ? <div>
                <div onClick={() => navigate('/Account')} className="nav-button">
                    Account
                </div>
            </div> :
                <div className='auth-buttons'>
                    <div onClick={() => navigate('/register')} className="nav-button">
                        Register
                    </div>
                    <div onClick={() => navigate('/login')} className="nav-button">
                        Log in
                    </div>
                </div>
            }
            <div onClick={() => navigate('/products')} className="nav-button">
                Products
            </div>
            <div onClick={() => navigate('/cart')} className="nav-button nav-cart">
            <FontAwesomeIcon icon={faCartShopping} />
            {cart.length > 0 && <div className="cart-count">
                    {cart.length}
                </div>}
                </div>
        </div>
    )
}

export default Navbar;