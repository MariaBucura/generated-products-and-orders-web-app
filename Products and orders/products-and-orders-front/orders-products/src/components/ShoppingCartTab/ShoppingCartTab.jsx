import { useEffect, useState } from 'react';
import './ShoppingCartTab.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretUp, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { useAuth } from '../../Context';

const ShoppingCartTab = () => {

    const {user} = useAuth();

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState();
    const [error, setError] = useState();
    const [email, setEmail] = useState(user ? user.email : "");


    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(cart);
    }, [cart]);

    useEffect(() => {
        getTotalSum();
    }, [cart, products]);

    useEffect(() => {


        const productRequests = cart.map((item) =>
            axios.get(`http://localhost:9000/product/${item.id}`)
        );

        Promise.all(productRequests)
            .then(responses => {
                const productData = responses.map((response) => response.data);

                setProducts(productData)
                console.log(cart);
            })
            .catch(err => {
                console.error('Error fetching products: ', err);
            })



    }, [cart]);

    const incQuantity = (productId) => {
        const newList = cart.map(item =>
            item.id == productId ? { ...item, quantity: item.quantity + 1 } : item
        );
        setCart(newList);
    }

    const decQuantity = (productId) => {
        const newList = cart.map(item =>
            item.id == productId ? { ...item, quantity: item.quantity - 1 } : item
        );
        const cartItem = newList.find(product => product.id == productId);
        const val = cartItem.quantity;
        if (val == 0) {
            const updatedCart = newList.filter(item => item.id !== productId);
            const updatedProducts = products.filter(item => item._id !== productId);
            setProducts(updatedProducts);
            setCart(updatedCart);
        } else {
            setCart(newList);
        }
    }

    const removeProduct = (productId) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        const updatedProducts = products.filter(item => item._id !== productId);
        setProducts(updatedProducts);
        setCart(updatedCart);
    }

    const getTotalSum = () => {
        let sum = 0;
        products.forEach(item => {
            const cartItem = cart.find(product => product.id === item._id);
            const quantity = cartItem.quantity;
            sum = sum + item.price * quantity;
        });
        const formattedNum = sum.toFixed(2);
        setTotal(formattedNum);
    }

    const handleSubmitOrder = async (e) => {
        e.preventDefault();
        try{
            console.log(cart);
            const response = await axios.post('http://localhost:9000/order/add', {
                email,
                orderItems: cart,
                total
            });

            localStorage.clear();

            window.location.href = '/success';
        }catch(err){
            setError('Error creating order');
        }
    }

    return (
        <form onSubmit={handleSubmitOrder} className="shopping-area">
            <div className="header-text">
                Your Cart
            </div>
            <div className="shopping-cart-container">
                <input type="hidden" value={email} />
                {products.length > 0 ? <div>
                    {products.map((item, index) => {
                        const cartItem = cart.find(product => product.id === item._id);
                        const quantity = cartItem.quantity;
                        return (
                            <div className="order-item-area">
                                <div key={item.id} className="cart-item">
                                    <div className="cart-details">
                                        <div className="cart-title">
                                            {item.name}
                                        </div>
                                        <input type="text" className='form-input quantity-input' readOnly value={quantity} />
                                        <div className="quantity-buttons">
                                            <div onClick={() => incQuantity(item._id)} className="q-button">
                                                <FontAwesomeIcon icon={faCaretUp} />
                                            </div>
                                            <div onClick={() => decQuantity(item._id)} className="q-button">
                                                <FontAwesomeIcon icon={faCaretDown} />
                                            </div>
                                        </div>
                                        <div onClick={() => removeProduct(item._id)} className="remove-button">
                                            remove
                                        </div>
                                    </div>
                                    <div className="price-item">
                                        ${item.price * quantity}
                                    </div>
                                </div>
                                {products.length > 1 && index < products.length - 1 && <hr className="order-line" />}
                            </div>
                        )
                    }
                    )}
                </div> : <div className='cart-info-text'>Your cart is empty!</div>}
                {products.length > 0 && <div className="place-order-options">
                    <div className="total-container">
                        <input type="hidden" value={total} />
                        Total: ${total}
                    </div>
                    {user ? <button type='submit' className="form-button order-button">
                        place order
                    </button> : <div className='order-info-text'>
                        You have to be logged in first!</div>}
                </div>}
            </div>
        </form>
    )
}

export default ShoppingCartTab;