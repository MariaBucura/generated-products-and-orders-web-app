import { useEffect, useState } from 'react';
import './MostProducts.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MostProducts = () => {

    const navigate = useNavigate();
    const [products, setProducts] = useState();

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await axios.get('http://localhost:9000/product/get/mostbought');
            setProducts(response.data);
        }

        fetchProducts();
    }, [products] );

    return(
        <div className="graph-products-area">
            <div className="bought-products-container">
            <div className="header-text">
                Most bought products
            </div>
            {products && products.length > 0 ? <div className='grid-area'>
                {products.map((product) => {
                return(
                    <div onClick={() => navigate(`/product/${product._id}`)} className="product-item">
                        <div className="product-item-details">
                        <div className="product-name">
                            {product.name}
                        </div>
                        <div className="times-bought">
                            {product.timesBought} sold
                        </div>
                        </div>
                        </div>
                )
            })}
            </div> : <div className='order-info-text'>
                there are no products to show.
                </div>}
            </div>
        </div>
    )
}

export default MostProducts;