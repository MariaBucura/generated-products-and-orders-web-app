import { useEffect, useState } from 'react';
import './ProductInfo.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../Context';

const ProductInfo = () => {

    const [loading, setLoading] = useState(true);
    const { productId } = useParams();
    const [product, setProduct] = useState();
    const [isEditing, setIsEditing] = useState(false);
    const {user} = useAuth();
    const [name, setName] = useState();
    const [price, setPrice] = useState();
    const [error, setError] = useState();
    const [cartList, setCartList] = useState(() => {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartList));
        console.log(cartList);
    }, [cartList]);

    useEffect(() => {
        axios.get(`http://localhost:9000/product/${productId}`)
        .then(response => {
            setProduct(response.data);
            setLoading(false);
        })
        .catch(err => {
            console.error('Error fetching product: ', err);
            setLoading(false);
        })
    }, [productId]);

    const addItem = (productId) => {

        const exists = cartList.some(item => item.id == productId);

        if(!exists){
            const newItem = {
                id: productId,
                quantity: 1
            };
            setCartList(prev => [...prev, newItem]);
        }else{
            const newList = cartList.map(item => 
                item.id == productId ? {...item, quantity: item.quantity + 1} : item
            );
            setCartList(newList);
        }
    }

    const handleUpdateProduct = async () => {
        try{
            const response = await axios.put(`http://localhost:9000/product/name/${productId}`, {
                name,
                price
            });
            setError('');
            window.location.href = `/product/${productId}`;
        }catch(err){
            setError('Unable to update product!');
        }
    }

    const deleteProduct = async () => {
        try{
            const response = await axios.delete(`http://localhost:9000/product/${productId}`);
            window.location.href = '/';
        }catch(err){
            setError('Unable to delete product!');
        }
    }

    if (loading) return <p>Loading...</p>;

    const toggleEditing = () => {
        setIsEditing(true);
    }



    return(
        <div className="product-area">
            <div className="product-information">
                <div className="product-info">
                    {error &&
                    <div className='error-text'>{error}</div>}
                {isEditing ? <div className="input-container">
                        <div className="input-label">
                            new name
                        </div>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-input" />
                    </div> : <div className="header-text">
                    {product.name}
                </div>}
                {isEditing ?
                <div className="input-container">
                <div className="input-label">
                    new price
                </div>
                <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="form-input" />
            </div> : <div className="header-text-1">
                    {product.price} $
                </div>}
                </div>
            </div>
            <div className="product-actions">
                <div onClick={() => addItem(product._id)} className="form-button">
                    Add to cart
                </div>
                {user && user.isAdmin && <div>
                    {isEditing ? 
                    <div className="form-button" onClick={handleUpdateProduct} style={{
                        backgroundColor: "#2c0c7e",
                        color: "#f1fefe"
                    }}>
                    Save changes
                </div> : <div onClick={toggleEditing} className="form-button" style={{
                        backgroundColor: "#2c0c7e",
                        color: "#f1fefe"
                    }}>
                    Edit product
                </div>}
                <div className="form-button" onClick={deleteProduct} style={{
                    backgroundColor: "#8410a8",
                    color: "#f1fefe"
                }}>
                    Delete product
                </div></div>}
            </div>
        </div>
    )
}

export default ProductInfo;