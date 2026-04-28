import './OrdersTab.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircle, faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { useAuth } from '../../Context';
import axios from 'axios';


const OrdersTab = () => {


    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [email, setEmail] = useState(user ? user.email : "");
    const [openOrderId, setOpenOrderId] = useState(null);
    const [products, setProducts] = useState({});

    useEffect(() => {
        if (user) {
            setEmail(user.email);
        }
    }, [user]);


    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.post('http://localhost:9000/order/email', {
                    email
                });

                setOrders(response.data);


            } catch (err) {
                console.error('Error fetching orders', err);
            }
        };

        if (email) {
            fetchOrders();
        }
    }, [email, user]);

    useEffect(() => {
        const fetchProducts = async () => {
            try{
                const ids = orders.flatMap(order => order.ordersItems.map(item => item.productId));
            const uniqueIds = Array.from(new Set(ids)); 
            const responses = await Promise.all(
                uniqueIds.map(id => axios.get(`http://localhost:9000/product/${id}`))
            );

            const productMap = {};
            responses.forEach(res => {
                productMap[res.data._id] = res.data;
            });

            setProducts(productMap);
            }
            catch(err){
                console.error("Error fetching products", err);
            }
        }

        if (orders.length > 0) {
            fetchProducts();
            console.log(products);
          }
    }, [orders]);

    return (
        <div className="orders-area">
            <div className="orders-container">
                <div className="header-text">
                    My orders
                </div>
                {orders.length > 0 && <div className='order-count'>
                    {orders.length == 1 ? <div>
                        You have {orders.length} order.
                    </div> : <div>
                        You have {orders.length} orders.
                        </div>}
                    </div>}
                {orders.length > 0 ?
                    <div>
                        {orders.map(order => {
                            const date = new Date(order.createdAt);
                            const formattedDate = date.toLocaleString(undefined, {
                                year: 'numeric',
                                month: 'numeric',
                                day: 'numeric',
                            });


                            const isOpen = openOrderId === order._id;
                            const toggleOpenOrder = () => {
                                setOpenOrderId(isOpen ? null : order._id);
                            }

                            return (
                                <div className="user-order-area">
                                    <div className="order-container-area">
                                        <div className="order-box" key={order._id}>
                                            <div className="order-text">
                                                <FontAwesomeIcon icon={faCircle} style={{
                                                    color: "#8410a8"
                                                }} />
                                                <div className="order-title">
                                                    {formattedDate}
                                                </div>
                                            </div>
                                            <div onClick={toggleOpenOrder} className="expand-button">
                                                <FontAwesomeIcon icon={faAngleLeft} />
                                            </div>
                                        </div>
                                        {isOpen && <div className='order-items'>
                                            {order.ordersItems.map(orderItem => {
                                                const productList = Object.values(products);
                                                const cartItem = productList.find(product => product._id === orderItem.productId);
                                                return (
                                                    <div className="order-info-area">
                                                        <div className='order-information'>
                                                        <div className="order-info-details">
                                                        <div className="item-name">
                                                        Name: {cartItem.name}
                                                        </div>
                                                        <div className="item-quantity">
                                                            Quantity: {orderItem.quantity}
                                                        </div>
                                                        </div>
                                                        <div className="calculated-price">
                                                            Price: ${order.discount ? <div>
                                                                {(orderItem.quantity * cartItem.price) * (1 - order.discount / 100)}
                                                            </div> : <div>
                                                                {orderItem.quantity * cartItem.price}
                                                                </div>}
                                                        </div>
                                                    </div>
                                                    </div>
                                            )
                                            })

                                            }
                                            <div className="order-total">
                                                        Order total: ${order.total}
                                                    </div>
                                        </div>}
                                        
                                    </div>
                                </div>

                            )
                        }
                        )}
                    </div> : <div className='order-info-text'>
                        You have no orders!
                    </div>
                }

            </div>
        </div>
    )
}

export default OrdersTab;